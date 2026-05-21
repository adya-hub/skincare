import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Link from "next/link";
import { User, ShoppingBag, Heart, ShieldAlert } from "lucide-react";

export const revalidate = 0; // Dynamic rendering

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login?callbackUrl=/account");
  }

  // Get user details and order count from database
  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      orders: {
        take: 3,
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!user) {
    redirect("/login");
  }

  const orderCount = await db.order.count({
    where: { userId: user.id },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 min-h-screen font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar Nav (Left) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="p-6 bg-neutral-50 dark:bg-neutral-900 border border-neutral-250/40 dark:border-neutral-800/40 rounded-sm space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-luxury-emerald-900 text-white flex items-center justify-center font-serif text-lg font-light">
                {user.name ? user.name[0].toUpperCase() : "U"}
              </div>
              <div className="min-w-0">
                <p className="font-serif text-base text-neutral-900 dark:text-white truncate font-medium">
                  {user.name}
                </p>
                <p className="text-[10px] text-neutral-450 dark:text-neutral-400 tracking-wider">
                  MEMBER
                </p>
              </div>
            </div>
            {user.role === "ADMIN" && (
              <Link
                href="/admin"
                className="flex items-center space-x-2 text-[10px] tracking-widest font-semibold text-luxury-gold-600 dark:text-luxury-gold-400 hover:underline"
              >
                <ShieldAlert size={14} />
                <span>ADMIN CONSOLE</span>
              </Link>
            )}
          </div>

          <nav className="flex flex-col space-y-2 text-xs tracking-wider font-semibold">
            <Link
              href="/account"
              className="px-4 py-3 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 rounded-sm font-bold"
            >
              PROFILE OVERVIEW
            </Link>
            <Link
              href="/account/orders"
              className="px-4 py-3 border border-neutral-250/30 dark:border-neutral-800/30 hover:bg-neutral-50 dark:hover:bg-neutral-900 rounded-sm text-neutral-700 dark:text-neutral-300"
            >
              MY ORDERS ({orderCount})
            </Link>
            <Link
              href="/account/wishlist"
              className="px-4 py-3 border border-neutral-250/30 dark:border-neutral-800/30 hover:bg-neutral-50 dark:hover:bg-neutral-900 rounded-sm text-neutral-700 dark:text-neutral-300"
            >
              MY WISHLIST
            </Link>
          </nav>
        </div>

        {/* Dashboard Content (Right) */}
        <div className="lg:col-span-9 space-y-10">
          <div className="space-y-2">
            <h1 className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-wide">
              Profile Overview
            </h1>
            <p className="text-xs text-neutral-450 dark:text-neutral-400">
              Manage your personal information and track your skincare order history.
            </p>
          </div>

          {/* User Details info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm space-y-4">
              <div className="flex items-center space-x-2 text-neutral-900 dark:text-white pb-3 border-b border-neutral-100 dark:border-neutral-850">
                <User size={16} className="text-luxury-gold-500" />
                <h3 className="font-serif text-lg tracking-wide">Account Details</h3>
              </div>
              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-neutral-400 block mb-0.5">NAME</span>
                  <span className="text-neutral-850 dark:text-neutral-200 font-semibold">{user.name}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block mb-0.5">EMAIL</span>
                  <span className="text-neutral-850 dark:text-neutral-200 font-semibold">{user.email}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block mb-0.5">JOIN DATE</span>
                  <span className="text-neutral-850 dark:text-neutral-200 font-semibold">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick summary cards */}
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/account/orders"
                className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm hover:border-luxury-gold-400/50 transition-colors flex flex-col justify-between"
              >
                <div className="w-8 h-8 rounded-full bg-luxury-emerald-50 dark:bg-luxury-emerald-950/30 text-luxury-emerald-800 dark:text-luxury-emerald-400 flex items-center justify-center">
                  <ShoppingBag size={15} />
                </div>
                <div className="mt-4">
                  <span className="text-neutral-400 text-[10px] tracking-wider block">TOTAL ORDERS</span>
                  <span className="font-serif text-2xl text-neutral-900 dark:text-white font-medium">
                    {orderCount}
                  </span>
                </div>
              </Link>

              <Link
                href="/account/wishlist"
                className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm hover:border-luxury-gold-400/50 transition-colors flex flex-col justify-between"
              >
                <div className="w-8 h-8 rounded-full bg-red-50 dark:bg-red-950/20 text-red-500 flex items-center justify-center">
                  <Heart size={15} fill="currentColor" />
                </div>
                <div className="mt-4">
                  <span className="text-neutral-400 text-[10px] tracking-wider block">SAVED ITEMS</span>
                  <span className="font-serif text-2xl text-neutral-900 dark:text-white font-medium">
                    Wishlist
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
