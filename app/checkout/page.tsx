"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { toast } from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getCartTotal, coupon, getCartCount, clearCart } = useCart();

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("USA");
  const [phone, setPhone] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<"STRIPE" | "RAZORPAY">("STRIPE");
  const [loading, setLoading] = useState(false);

  const cartCount = getCartCount();
  const subtotal = getCartTotal();

  // Calculate discount if coupon is present
  let discount = 0;
  if (coupon) {
    if (coupon.type === "PERCENTAGE") {
      discount = (subtotal * coupon.discount) / 100;
    } else {
      discount = coupon.discount;
    }
  }

  const total = Math.max(0, subtotal - discount);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setLoading(true);
    const shippingAddress = { name, email, address, city, postalCode, country, phone };

    try {
      if (paymentMethod === "STRIPE") {
        // Stripe integration flow
        const response = await fetch("/api/checkout/stripe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: items.map((item) => ({
              productId: item.product.id,
              quantity: item.quantity,
              price: item.product.discountPrice || item.product.price,
            })),
            couponCode: coupon?.code || null,
            shippingAddress,
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Stripe checkout initialization failed");
        }

        if (data.url) {
          // Clear cart on redirect
          clearCart();
          window.location.href = data.url;
        } else {
          throw new Error("No checkout URL returned from Stripe");
        }
      } else {
        // Razorpay integration flow
        const response = await fetch("/api/checkout/razorpay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: items.map((item) => ({
              productId: item.product.id,
              quantity: item.quantity,
              price: item.product.discountPrice || item.product.price,
            })),
            couponCode: coupon?.code || null,
            shippingAddress,
          }),
        });

        const orderData = await response.json();
        if (!response.ok) {
          throw new Error(orderData.message || "Razorpay order creation failed");
        }

        // Initialize Razorpay SDK checkout modal
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder",
          amount: orderData.amount,
          currency: orderData.currency,
          name: "KYNARAA Skincare",
          description: "High-performance organic elixirs",
          order_id: orderData.id,
          handler: async function (paymentResponse: any) {
            try {
              // Verify payment signature
              const verifyResponse = await fetch("/api/checkout/razorpay/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  razorpay_order_id: paymentResponse.razorpay_order_id,
                  razorpay_payment_id: paymentResponse.razorpay_payment_id,
                  razorpay_signature: paymentResponse.razorpay_signature,
                  orderId: orderData.orderId,
                }),
              });

              const verifyData = await verifyResponse.json();
              if (!verifyResponse.ok || !verifyData.success) {
                throw new Error(verifyData.message || "Payment verification failed");
              }

              clearCart();
              toast.success("Order placed successfully!");
              router.push(`/checkout/success?order_id=${orderData.orderId}`);
            } catch (err: any) {
              toast.error(err.message || "Verification failed");
            }
          },
          prefill: {
            name: name,
            email: email,
            contact: phone,
          },
          theme: {
            color: "#11221c", // emerald green
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.on("payment.failed", function (resp: any) {
          toast.error(`Payment failed: ${resp.error.description}`);
        });
        rzp.open();
      }
    } catch (error: any) {
      toast.error(error.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 min-h-screen font-sans">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Checkout Form (Left) */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center space-x-2 text-xs text-neutral-450">
            <Link href="/products" className="hover:text-luxury-gold-400 transition-colors flex items-center space-x-1">
              <ArrowLeft size={12} />
              <span>CONTINUE SHOPPING</span>
            </Link>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-wide">
              Secure Checkout
            </h1>
            <p className="text-xs text-neutral-450 dark:text-neutral-400">
              Please enter your shipping address and select a payment method.
            </p>
          </div>

          <form onSubmit={handleCheckout} className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-serif text-lg text-neutral-900 dark:text-white tracking-wide border-b border-neutral-100 dark:border-neutral-850 pb-2">
                Shipping Address
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest text-neutral-500 font-semibold uppercase block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Elena Rostova"
                    className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest text-neutral-500 font-semibold uppercase block">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena@example.com"
                    className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] tracking-widest text-neutral-500 font-semibold uppercase block">
                  Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="742 Evergreen Terrace"
                  className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest text-neutral-500 font-semibold uppercase block">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Springfield"
                    className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest text-neutral-500 font-semibold uppercase block">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="97477"
                    className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] tracking-widest text-neutral-500 font-semibold uppercase block">
                    Country *
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="USA"
                    className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] tracking-widest text-neutral-500 font-semibold uppercase block">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 019-2834"
                  className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* Payment options */}
            <div className="space-y-4 pt-4">
              <h3 className="font-serif text-lg text-neutral-900 dark:text-white tracking-wide border-b border-neutral-100 dark:border-neutral-850 pb-2">
                Payment Method
              </h3>
              <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("STRIPE")}
                  className={`p-4 border rounded-sm flex flex-col justify-between h-24 text-left transition-all ${
                    paymentMethod === "STRIPE"
                      ? "border-luxury-gold-400 bg-neutral-50 dark:bg-neutral-900"
                      : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-400"
                  }`}
                >
                  <span className="font-bold tracking-wider">STRIPE</span>
                  <span className="text-[10px] text-neutral-450 dark:text-neutral-400">
                    Visa, Mastercard, Amex, Apple Pay
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("RAZORPAY")}
                  className={`p-4 border rounded-sm flex flex-col justify-between h-24 text-left transition-all ${
                    paymentMethod === "RAZORPAY"
                      ? "border-luxury-gold-400 bg-neutral-50 dark:bg-neutral-900"
                      : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-400"
                  }`}
                >
                  <span className="font-bold tracking-wider">RAZORPAY</span>
                  <span className="text-[10px] text-neutral-450 dark:text-neutral-400">
                    UPI, NetBanking, Cards, Wallets
                  </span>
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || items.length === 0}
              className="w-full bg-luxury-gold-400 hover:bg-luxury-gold-300 text-neutral-950 font-medium text-xs tracking-[0.2em] py-4 rounded-sm transition-colors uppercase disabled:opacity-50"
            >
              {loading ? "PROCESSING..." : `PAY $${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Order Summary sidebar (Right) */}
        <div className="lg:col-span-5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-850/40 rounded-sm p-6 space-y-6 h-fit">
          <div className="flex items-center space-x-2 text-neutral-900 dark:text-white pb-3 border-b border-neutral-100 dark:border-neutral-850">
            <ShoppingBag size={16} />
            <h3 className="font-serif text-lg tracking-wide">Order Summary</h3>
          </div>

          <div className="max-h-[250px] overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-850 pr-1">
            {items.map((item) => (
              <div key={item.product.id} className="py-3 flex items-center justify-between text-xs font-sans">
                <div className="min-w-0 flex-1 pr-3">
                  <p className="font-semibold text-neutral-800 dark:text-neutral-200 truncate">
                    {item.product.name}
                  </p>
                  <p className="text-neutral-450 dark:text-neutral-400">Qty: {item.quantity}</p>
                </div>
                <span className="font-semibold text-neutral-850 dark:text-neutral-200">
                  ${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-neutral-100 dark:border-neutral-850 pt-4 space-y-2 text-xs font-sans tracking-wide">
            <div className="flex justify-between text-neutral-500">
              <span>SUBTOTAL</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {coupon && (
              <div className="flex justify-between text-luxury-emerald-800 dark:text-luxury-emerald-400 font-semibold">
                <span>COUPON DISCOUNT ({coupon.code})</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-500">
              <span>SHIPPING</span>
              <span className="text-green-500 font-semibold">FREE</span>
            </div>
            <div className="h-px bg-neutral-200 dark:bg-neutral-800 w-full my-2" />
            <div className="flex justify-between text-sm font-bold text-neutral-900 dark:text-white">
              <span>TOTAL</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
