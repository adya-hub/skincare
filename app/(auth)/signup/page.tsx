"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.message || "Failed to register account");
      }

      toast.success("Account registered successfully! Please login.");
      router.push("/login");
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-neutral-50 dark:bg-neutral-950 font-sans">
      <div className="w-full max-w-[400px] bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm p-8 shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <span className="text-luxury-gold-400 text-[10px] tracking-[0.3em] font-semibold uppercase block">
            CREATE ACCOUNT
          </span>
          <h1 className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-wide">
            Join Kynaraa
          </h1>
          <p className="text-xs text-neutral-450 dark:text-neutral-400">
            Enjoy custom rituals, order tracking and members-only offers.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div className="space-y-1.5">
            <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
              FULL NAME
            </label>
            <input
              type="text"
              placeholder="Elena Rostova"
              {...register("name")}
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-950 dark:text-white"
            />
            {errors.name && (
              <p className="text-[10px] text-red-500 tracking-wide">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              placeholder="elena@example.com"
              {...register("email")}
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-950 dark:text-white"
            />
            {errors.email && (
              <p className="text-[10px] text-red-500 tracking-wide">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="******"
              {...register("password")}
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-950 dark:text-white"
            />
            {errors.password && (
              <p className="text-[10px] text-red-500 tracking-wide">{errors.password.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-luxury-gold-400 hover:bg-luxury-gold-300 text-neutral-950 font-medium text-xs tracking-[0.2em] py-4 rounded-sm transition-colors uppercase disabled:opacity-50"
          >
            {loading ? "Registering..." : "REGISTER"}
          </button>
        </form>

        <div className="text-center text-xs text-neutral-450 dark:text-neutral-450 pt-2">
          <span>Already have an account? </span>
          <Link href="/login" className="text-luxury-gold-500 font-semibold hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
