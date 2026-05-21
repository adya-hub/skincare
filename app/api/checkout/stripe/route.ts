import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const { items, couponCode, shippingAddress, billingAddress } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ message: "No items in checkout" }, { status: 400 });
    }

    // 1. Resolve and validate products from database to prevent price manipulation
    const lineItems = [];
    let subtotal = 0;
    const validatedItemsData = [];

    for (const item of items) {
      const dbProduct = await db.product.findUnique({
        where: { id: item.productId },
      });

      if (!dbProduct) {
        return NextResponse.json({ message: `Product ${item.productId} not found` }, { status: 404 });
      }

      if (dbProduct.stock < item.quantity) {
        return NextResponse.json({ message: `Insufficient stock for ${dbProduct.name}` }, { status: 400 });
      }

      const itemPrice = dbProduct.price;
      subtotal += itemPrice * item.quantity;

      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: dbProduct.name,
            images: dbProduct.images,
            description: dbProduct.description,
          },
          unit_amount: Math.round(itemPrice * 100), // in cents
        },
        quantity: item.quantity,
      });

      validatedItemsData.push({
        productId: dbProduct.id,
        quantity: item.quantity,
        price: itemPrice,
        total: itemPrice * item.quantity,
        name: dbProduct.name,
        image: dbProduct.images[0] || "/placeholder.jpg",
      });
    }

    // 2. Validate and apply coupon if provided
    let discountAmount = 0;
    let validatedCoupon = null;

    if (couponCode) {
      validatedCoupon = await db.coupon.findUnique({
        where: { code: couponCode.toUpperCase() },
      });

      if (validatedCoupon && validatedCoupon.isActive) {
        if (validatedCoupon.type === "PERCENTAGE") {
          discountAmount = (subtotal * validatedCoupon.value) / 100;
        } else {
          discountAmount = validatedCoupon.value;
        }
      }
    }

    const total = Math.max(0, subtotal - discountAmount);

    // Generate a unique order number
    const orderNumber = "KYN-" + Date.now().toString() + "-" + Math.floor(1000 + Math.random() * 9000).toString();

    // 3. Create placeholder order in database
    const order = await db.order.create({
      data: {
        orderNumber,
        userId: session?.user?.id || null, // Guest checkout supported
        guestEmail: !session?.user?.id ? (shippingAddress?.email || "guest@kynaraa.com") : null,
        status: "PENDING",
        total,
        subtotal,
        discount: discountAmount,
        shippingAddress: JSON.stringify(shippingAddress),
        billingAddress: JSON.stringify(billingAddress || shippingAddress),
        paymentMethod: "STRIPE",
        paymentStatus: "UNPAID",
        items: {
          create: validatedItemsData,
        },
      },
    });

    // 4. Create Stripe Session
    const origin = new URL(request.url).origin;
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${origin}/checkout/cancel?order_id=${order.id}`,
      metadata: {
        orderId: order.id,
        userId: session?.user?.id || "guest",
      },
    });

    // Update order with checkout session id
    await db.order.update({
      where: { id: order.id },
      data: {
        paymentIntentId: stripeSession.id, // Store session id to verify on return
      },
    });

    return NextResponse.json({ id: stripeSession.id, url: stripeSession.url });
  } catch (error: any) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ message: "Checkout failed", error: error.message }, { status: 550 });
  }
}
