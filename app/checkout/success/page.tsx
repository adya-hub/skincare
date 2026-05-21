import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import Link from "next/link";
import { CheckCircle, ShoppingBag } from "lucide-react";

interface SuccessPageProps {
  searchParams: {
    session_id?: string;
    order_id?: string;
  };
}

export const revalidate = 0; // Dynamic rendering

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id, order_id } = searchParams;

  let orderVerified = false;

  if (order_id) {
    try {
      // 1. Verify and update payment status for Stripe
      if (session_id) {
        const stripeSession = await stripe.checkout.sessions.retrieve(session_id);
        if (stripeSession.payment_status === "paid") {
          // Update order and reduce stock in database transaction
          const order = await db.order.findUnique({
            where: { id: order_id },
            include: { items: true },
          });

          if (order && order.paymentStatus !== "PAID") {
            await db.$transaction([
              db.order.update({
                where: { id: order_id },
                data: {
                  paymentStatus: "PAID",
                  status: "PROCESSING",
                },
              }),
              ...order.items.map((item) =>
                db.product.update({
                  where: { id: item.productId },
                  data: {
                    stock: {
                      decrement: item.quantity,
                    },
                  },
                })
              ),
            ]);
          }
          orderVerified = true;
        }
      } else {
        // Razorpay already verified client side and processed
        const order = await db.order.findUnique({
          where: { id: order_id },
        });
        if (order && order.paymentStatus === "PAID") {
          orderVerified = true;
        }
      }
    } catch (err) {
      console.error("Order payment post-verification error:", err);
    }
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center font-sans min-h-[70vh] flex flex-col justify-center items-center space-y-6">
      <div className="text-green-500 w-16 h-16 rounded-full bg-green-50 dark:bg-green-950/20 flex items-center justify-center">
        <CheckCircle size={40} />
      </div>

      <div className="space-y-2">
        <span className="text-luxury-gold-500 text-[10px] tracking-[0.3em] font-semibold uppercase block">
          TRANSACTION COMPLETE
        </span>
        <h1 className="font-serif text-3xl text-neutral-900 dark:text-white tracking-wide">
          Thank You for Your Order!
        </h1>
        <p className="text-xs text-neutral-450 dark:text-neutral-400 leading-relaxed max-w-sm">
          Your payment has been successfully processed and your skincare ritual elixirs are being formulated for shipment.
        </p>
      </div>

      {order_id && (
        <div className="p-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm text-xs tracking-wider w-full">
          <p className="text-neutral-400 block mb-1">YOUR ORDER ID</p>
          <p className="font-bold text-neutral-850 dark:text-neutral-200">{order_id}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 w-full pt-4">
        <Link
          href="/account/orders"
          className="flex-1 flex items-center justify-center space-x-2 bg-neutral-900 dark:bg-neutral-850 hover:bg-neutral-800 text-white font-sans text-xs tracking-[0.15em] font-semibold py-3.5 rounded-sm uppercase transition-colors"
        >
          <ShoppingBag size={14} />
          <span>VIEW ORDER STATUS</span>
        </Link>
        <Link
          href="/products"
          className="flex-1 flex items-center justify-center border border-neutral-200 dark:border-neutral-850 hover:border-neutral-450 text-neutral-600 dark:text-neutral-400 font-sans text-xs tracking-[0.15em] font-semibold py-3.5 rounded-sm uppercase transition-colors"
        >
          <span>CONTINUE SHOPPING</span>
        </Link>
      </div>
    </div>
  );
}
