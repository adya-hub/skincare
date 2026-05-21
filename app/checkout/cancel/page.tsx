import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function CheckoutCancelPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center font-sans min-h-[70vh] flex flex-col justify-center items-center space-y-6">
      <div className="text-amber-500 w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center">
        <AlertTriangle size={40} />
      </div>

      <div className="space-y-2">
        <span className="text-neutral-450 dark:text-neutral-400 text-[10px] tracking-[0.3em] font-semibold uppercase block">
          PAYMENT CANCELLED
        </span>
        <h1 className="font-serif text-3xl text-neutral-900 dark:text-white tracking-wide">
          Transaction Cancelled
        </h1>
        <p className="text-xs text-neutral-450 dark:text-neutral-450 leading-relaxed max-w-sm">
          Your payment session was cancelled. No charges were made. You can review your cart items and retry whenever you are ready.
        </p>
      </div>

      <div className="flex gap-4 w-full pt-4 max-w-sm">
        <Link
          href="/checkout"
          className="flex-1 text-center bg-luxury-gold-400 hover:bg-luxury-gold-300 text-neutral-950 font-sans text-xs tracking-[0.15em] font-semibold py-3.5 rounded-sm uppercase transition-colors"
        >
          Return to Checkout
        </Link>
      </div>
    </div>
  );
}
