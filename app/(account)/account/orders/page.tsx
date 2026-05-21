import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Link from "next/link";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export const revalidate = 0; // Dynamic rendering

export default async function OrdersHistoryPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login?callbackUrl=/account/orders");
  }

  // Retrieve user orders
  const orders = await db.order.findMany({
    where: { userId: session.user.id },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 min-h-screen font-sans">
      <div className="space-y-8">
        {/* Header Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-neutral-400">
          <Link href="/account" className="hover:text-luxury-gold-400 transition-colors flex items-center space-x-1">
            <ArrowLeft size={12} />
            <span>BACK TO PROFILE</span>
          </Link>
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-wide">
            Your Order History
          </h1>
          <p className="text-xs text-neutral-450 dark:text-neutral-400">
            Check the status of your current skincare shipments and view previous receipts.
          </p>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-20 bg-neutral-50 dark:bg-neutral-900 border border-neutral-250/40 dark:border-neutral-850/40 rounded-sm">
              <ShoppingBag className="mx-auto text-neutral-350 dark:text-neutral-600 mb-4" size={40} />
              <p className="font-sans text-neutral-450 dark:text-neutral-400 text-sm tracking-wider mb-4">
                You have not placed any orders yet.
              </p>
              <Link
                href="/products"
                className="inline-block bg-luxury-emerald-900 text-white font-sans text-xs tracking-wider uppercase px-6 py-3 rounded-sm hover:bg-luxury-emerald-800 transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm overflow-hidden shadow-sm"
              >
                {/* Header detail */}
                <div className="bg-neutral-50 dark:bg-neutral-950 p-4 border-b border-neutral-150/40 dark:border-neutral-800/40 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs tracking-wider">
                  <div>
                    <p className="text-neutral-400 block mb-0.5">ORDER ID</p>
                    <p className="text-neutral-800 dark:text-neutral-200 font-semibold truncate">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-neutral-400 block mb-0.5">DATE</p>
                    <p className="text-neutral-800 dark:text-neutral-200 font-semibold">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-neutral-400 block mb-0.5">PAYMENT</p>
                    <p className={`font-semibold ${order.paymentStatus === "PAID" ? "text-green-500" : "text-amber-500"}`}>
                      {order.paymentStatus}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-neutral-400 block mb-0.5">TOTAL</p>
                    <p className="text-neutral-800 dark:text-neutral-200 font-semibold">${order.total.toFixed(2)}</p>
                  </div>
                </div>

                {/* Items loop */}
                <div className="p-4 divide-y divide-neutral-100 dark:divide-neutral-850">
                  {order.items.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                          {item.product?.name || "Skincare Product"}
                        </p>
                        <p className="text-neutral-400">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer status banner */}
                <div className="bg-neutral-50/60 dark:bg-neutral-950/40 px-4 py-3 border-t border-neutral-150/40 dark:border-neutral-800/40 flex justify-between items-center text-xs">
                  <span className="text-neutral-450 dark:text-neutral-400 uppercase tracking-widest text-[10px]">
                    Status: <span className="font-bold text-neutral-800 dark:text-neutral-200">{order.status}</span>
                  </span>
                  {order.paymentMethod && (
                    <span className="text-neutral-400 text-[10px] tracking-wider font-semibold">
                      METHOD: {order.paymentMethod}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
