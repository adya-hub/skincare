"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { toast } from "react-hot-toast";

export default function CouponInput() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const { coupon, applyCoupon, removeCoupon } = useCart();

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.toUpperCase() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to validate coupon");
      }

      applyCoupon(data.coupon);
      toast.success(`Coupon '${data.coupon.code}' applied!`);
      setCode("");
    } catch (error: any) {
      toast.error(error.message || "Invalid coupon code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      {coupon ? (
        <div className="flex items-center justify-between bg-luxury-emerald-50 dark:bg-luxury-emerald-950/30 border border-luxury-emerald-800/20 px-3 py-2.5 rounded-sm text-xs">
          <span className="text-luxury-emerald-800 dark:text-luxury-emerald-300 font-medium tracking-wide">
            COUPON: {coupon.code} (-{coupon.type === "PERCENTAGE" ? `${coupon.discount}%` : `$${coupon.discount}`})
          </span>
          <button
            onClick={() => {
              removeCoupon();
              toast.success("Coupon removed");
            }}
            className="text-red-500 hover:text-red-700 transition-colors uppercase font-sans font-bold text-[9px] tracking-wider"
          >
            REMOVE
          </button>
        </div>
      ) : (
        <form onSubmit={handleApply} className="flex gap-2">
          <input
            type="text"
            placeholder="PROMO CODE"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-xs tracking-wider rounded-sm focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 uppercase"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-neutral-900 dark:bg-neutral-800 hover:bg-neutral-800 dark:hover:bg-neutral-700 text-white font-sans text-[10px] tracking-widest font-semibold px-4 rounded-sm transition-colors uppercase disabled:opacity-50"
          >
            {loading ? "..." : "APPLY"}
          </button>
        </form>
      )}
    </div>
  );
}
