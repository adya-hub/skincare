"use client";

import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { ShoppingBag, Box, PlusCircle } from "lucide-react";
import { Order, Product, Category } from "@/types";

interface AdminClientTabsProps {
  initialOrders: any[];
  initialProducts: any[];
  categories: Category[];
}

export default function AdminClientTabs({
  initialOrders,
  initialProducts,
  categories,
}: AdminClientTabsProps) {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>(initialOrders);
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  // New Product Form State
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [stock, setStock] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [howToUse, setHowToUse] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleStatusChange = async (orderId: string, status: string) => {
    setUpdatingOrderId(orderId);
    try {
      const response = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status }),
      });

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      toast.success("Order status updated!");
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || "Failed to update order status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug || !price || !stock || !categoryId) {
      toast.error("Please fill all required fields");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug,
          description,
          price,
          discountPrice: discountPrice || null,
          stock,
          categoryId,
          images: imageUrl ? [imageUrl] : [],
          ingredients: ingredients.split(",").map((s) => s.trim()).filter(Boolean),
          howToUse,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to create product");
      }

      toast.success("Formula created successfully!");
      // Reset form
      setName("");
      setSlug("");
      setDescription("");
      setPrice("");
      setDiscountPrice("");
      setStock("");
      setCategoryId("");
      setImageUrl("");
      setIngredients("");
      setHowToUse("");
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || "Failed to create formula");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Tabs.Root defaultValue="orders" className="w-full space-y-6">
      <Tabs.List className="flex border-b border-neutral-200 dark:border-neutral-800">
        <Tabs.Trigger
          value="orders"
          className="flex items-center space-x-2 px-6 py-4 border-b-2 border-transparent data-[state=active]:border-luxury-gold-400 text-xs tracking-widest font-semibold text-neutral-500 data-[state=active]:text-neutral-900 dark:data-[state=active]:text-white transition-all uppercase"
        >
          <ShoppingBag size={14} />
          <span>Orders ({orders.length})</span>
        </Tabs.Trigger>
        <Tabs.Trigger
          value="products"
          className="flex items-center space-x-2 px-6 py-4 border-b-2 border-transparent data-[state=active]:border-luxury-gold-400 text-xs tracking-widest font-semibold text-neutral-500 data-[state=active]:text-neutral-900 dark:data-[state=active]:text-white transition-all uppercase"
        >
          <Box size={14} />
          <span>Formulas ({products.length})</span>
        </Tabs.Trigger>
        <Tabs.Trigger
          value="add-product"
          className="flex items-center space-x-2 px-6 py-4 border-b-2 border-transparent data-[state=active]:border-luxury-gold-400 text-xs tracking-widest font-semibold text-neutral-500 data-[state=active]:text-neutral-900 dark:data-[state=active]:text-white transition-all uppercase"
        >
          <PlusCircle size={14} />
          <span>Add Formula</span>
        </Tabs.Trigger>
      </Tabs.List>

      {/* Orders Tab Content */}
      <Tabs.Content value="orders" className="space-y-4">
        {orders.length === 0 ? (
          <p className="text-sm text-neutral-500 py-10 text-center">No orders available.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-450 dark:text-neutral-450 tracking-wider">
                  <th className="py-4">ORDER ID</th>
                  <th className="py-4">CUSTOMER</th>
                  <th className="py-4">TOTAL</th>
                  <th className="py-4">PAYMENT STATUS</th>
                  <th className="py-4">FULFILLMENT</th>
                  <th className="py-4 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-850">
                {orders.map((ord) => (
                  <tr key={ord.id} className="text-neutral-800 dark:text-neutral-200">
                    <td className="py-4 pr-4 font-semibold truncate max-w-[120px]">{ord.id}</td>
                    <td className="py-4 pr-4">
                      <p className="font-semibold">{ord.user?.name || "Guest"}</p>
                      <p className="text-neutral-400 text-[10px]">{ord.user?.email || ord.guestEmail}</p>
                    </td>
                    <td className="py-4 pr-4 font-semibold">${ord.total.toFixed(2)}</td>
                    <td className="py-4 pr-4">
                      <span className={`font-semibold ${ord.paymentStatus === "PAID" ? "text-green-500" : "text-amber-500"}`}>
                        {ord.paymentStatus}
                      </span>
                    </td>
                    <td className="py-4 pr-4 font-bold">{ord.status}</td>
                    <td className="py-4 text-right">
                      <select
                        value={ord.status}
                        disabled={updatingOrderId === ord.id}
                        onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                        className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 px-2 py-1.5 text-[10px] tracking-wider rounded-sm focus:outline-none focus:border-luxury-gold-400 uppercase font-semibold text-neutral-800 dark:text-neutral-200 cursor-pointer"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Tabs.Content>

      {/* Products Tab Content */}
      <Tabs.Content value="products" className="space-y-4">
        {products.length === 0 ? (
          <p className="text-sm text-neutral-500 py-10 text-center">No formulas registered.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-450 dark:text-neutral-450 tracking-wider">
                  <th className="py-4">FORMULA NAME</th>
                  <th className="py-4">CATEGORY</th>
                  <th className="py-4">PRICE</th>
                  <th className="py-4">STOCK</th>
                  <th className="py-4 text-right">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-850">
                {products.map((prod) => (
                  <tr key={prod.id} className="text-neutral-800 dark:text-neutral-200">
                    <td className="py-4 pr-4 font-semibold">{prod.name}</td>
                    <td className="py-4 pr-4 uppercase">{prod.category?.name}</td>
                    <td className="py-4 pr-4 font-semibold">${prod.price.toFixed(2)}</td>
                    <td className="py-4 pr-4">
                      <span className={`font-semibold ${prod.stock <= 5 ? "text-red-500" : ""}`}>
                        {prod.stock} units
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      {prod.stock > 0 ? (
                        <span className="text-green-500 font-semibold uppercase">In Stock</span>
                      ) : (
                        <span className="text-red-500 font-semibold uppercase">Sold Out</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Tabs.Content>

      {/* Add Product Tab Content */}
      <Tabs.Content value="add-product">
        <form onSubmit={handleProductSubmit} className="max-w-2xl bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 p-8 rounded-sm space-y-6">
          <h3 className="font-serif text-lg tracking-wide text-neutral-900 dark:text-white mb-4">
            Register New Botanical Formula
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Golden Hydration Nectar"
                className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
              />
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
                Product Slug *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="golden-hydration-nectar"
                className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Price */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
                Price ($) *
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="85.00"
                className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
              />
            </div>

            {/* Discount Price */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
                Discount Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                value={discountPrice}
                onChange={(e) => setDiscountPrice(e.target.value)}
                placeholder="68.00"
                className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
              />
            </div>

            {/* Stock */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
                Stock Quantity *
              </label>
              <input
                type="number"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="100"
                className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
                Category *
              </label>
              <select
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 text-neutral-800 dark:text-neutral-200 cursor-pointer"
              >
                <option value="">SELECT CATEGORY</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Image URL */}
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
                Image URL
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed description of the formula..."
              rows={4}
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
            />
          </div>

          {/* Ingredients list (comma separated) */}
          <div className="space-y-1.5">
            <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
              Key Ingredients (comma-separated list)
            </label>
            <input
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="Rosehip Oil, Squalane, Silver Ear Mushroom"
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
            />
          </div>

          {/* How to use */}
          <div className="space-y-1.5">
            <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
              Ritual instructions (How to Use)
            </label>
            <input
              type="text"
              value={howToUse}
              onChange={(e) => setHowToUse(e.target.value)}
              placeholder="Apply 3-4 drops morning and evening onto cleansed, damp skin."
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-luxury-gold-400 hover:bg-luxury-gold-300 text-neutral-950 font-medium text-xs tracking-[0.2em] py-4 rounded-sm transition-colors uppercase disabled:opacity-50"
          >
            {submitting ? "Creating Formula..." : "CREATE FORMULA"}
          </button>
        </form>
      </Tabs.Content>
    </Tabs.Root>
  );
}
