import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import AdminClientTabs from "./AdminClientTabs";

export const revalidate = 0; // Dynamic rendering

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    redirect("/account");
  }

  // Calculate statistics
  const [totalOrders, totalProducts, totalUsers, categories] = await Promise.all([
    db.order.count(),
    db.product.count(),
    db.user.count(),
    db.category.findMany(),
  ]);

  const paidOrders = await db.order.findMany({
    where: { paymentStatus: "PAID" },
    select: { total: true },
  });

  const totalRevenue = paidOrders.reduce((sum, order) => sum + order.total, 0);

  // Retrieve details
  const orders = await db.order.findMany({
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const products = await db.product.findMany({
    include: {
      category: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 min-h-screen font-sans space-y-10">
      {/* Header */}
      <div className="space-y-2">
        <span className="text-luxury-gold-400 text-[10px] tracking-[0.3em] font-semibold uppercase block">
          KYNARAA CONTROL CENTER
        </span>
        <h1 className="font-serif text-3xl md:text-4xl text-neutral-900 dark:text-white tracking-wide">
          Admin Dashboard
        </h1>
        <p className="text-xs text-neutral-450 dark:text-neutral-400">
          Monitor revenue, manage botanical inventory, and coordinate customer shipments.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm">
          <p className="text-neutral-400 text-[10px] tracking-wider uppercase font-semibold">TOTAL REVENUE</p>
          <p className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white font-medium mt-2">
            ${totalRevenue.toFixed(2)}
          </p>
        </div>
        <div className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm">
          <p className="text-neutral-400 text-[10px] tracking-wider uppercase font-semibold">ORDERS PLACED</p>
          <p className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white font-medium mt-2">
            {totalOrders}
          </p>
        </div>
        <div className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm">
          <p className="text-neutral-400 text-[10px] tracking-wider uppercase font-semibold">ACTIVE FORMULAS</p>
          <p className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white font-medium mt-2">
            {totalProducts}
          </p>
        </div>
        <div className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm">
          <p className="text-neutral-400 text-[10px] tracking-wider uppercase font-semibold">REGISTERED USERS</p>
          <p className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white font-medium mt-2">
            {totalUsers}
          </p>
        </div>
      </div>

      {/* Dynamic Orders & Product management (using a Client component wrapper to handle form interactive states) */}
      <AdminClientTabs
        initialOrders={orders}
        initialProducts={products}
        categories={categories}
      />
    </div>
  );
}
