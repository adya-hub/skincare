import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { razorpay } from "@/lib/razorpay";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const { items, couponCode, shippingAddress, billingAddress } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ message: "No items in checkout" }, { status: 400 });
    }

    let subtotal = 0;
    const validatedItemsData = [];

    // Validate prices and stock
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

      validatedItemsData.push({
        productId: dbProduct.id,
        quantity: item.quantity,
        price: itemPrice,
        total: itemPrice * item.quantity,
        name: dbProduct.name,
        image: dbProduct.images[0] || "/placeholder.jpg",
      });
    }

    // Apply Coupon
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

    // Create Order in DB
    const order = await db.order.create({
      data: {
        orderNumber,
        userId: session?.user?.id || null,
        guestEmail: !session?.user?.id ? (shippingAddress?.email || "guest@kynaraa.com") : null,
        status: "PENDING",
        total,
        subtotal,
        discount: discountAmount,
        shippingAddress: JSON.stringify(shippingAddress),
        billingAddress: JSON.stringify(billingAddress || shippingAddress),
        paymentMethod: "RAZORPAY",
        paymentStatus: "UNPAID",
        items: {
          create: validatedItemsData,
        },
      },
    });

    // Create Razorpay Order
    const options = {
      amount: Math.round(total * 100), // amount in paisa (INR/cents equiv)
      currency: "INR",
      receipt: `order_rcpt_${order.id}`,
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Update order with payment intent ID (razorpay order id)
    await db.order.update({
      where: { id: order.id },
      data: {
        paymentIntentId: razorpayOrder.id,
      },
    });

    return NextResponse.json({
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      orderId: order.id,
    });
  } catch (error: any) {
    console.error("Razorpay checkout error:", error);
    return NextResponse.json({ message: "Razorpay checkout failed", error: error.message }, { status: 550 });
  }
}
