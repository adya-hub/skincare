"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "react-hot-toast";

import { Suspense } from "react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  const callbackUrl = searchParams.get("callbackUrl") || "/account";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: data.email.toLowerCase(),
        password: data.password,
      });

      if (result?.error) {
        throw new Error(result.error || "Invalid credentials");
      }

      toast.success("Welcome back to Kynaraa!");
      router.push(callbackUrl);
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-neutral-50 dark:bg-neutral-950 font-sans">
      <div className="w-full max-w-[400px] bg-white dark:bg-neutral-900 border border-neutral-200/40 dark:border-neutral-800/40 rounded-sm p-8 shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <span className="text-luxury-gold-400 text-[10px] tracking-[0.3em] font-semibold uppercase block">
            MEMBERS SIGN IN
          </span>
          <h1 className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-wide">
            Welcome Back
          </h1>
          <p className="text-xs text-neutral-450 dark:text-neutral-400">
            Sign in to access your saved rituals and track your orders.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              placeholder="elena@example.com"
              {...register("email")}
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-955 dark:text-white"
            />
            {errors.email && (
              <p className="text-[10px] text-red-500 tracking-wide">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] tracking-widest text-neutral-500 font-semibold uppercase block">
                PASSWORD
              </label>
              <Link
                href="/forgot-password"
                className="text-[9px] text-neutral-400 hover:text-neutral-900 dark:hover:text-white tracking-wide"
              >
                FORGOT PASSWORD?
              </Link>
            </div>
            <input
              type="password"
              placeholder="******"
              {...register("password")}
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-sm px-3.5 py-3 text-xs tracking-wider focus:outline-none focus:border-luxury-gold-400 placeholder:text-neutral-500 text-neutral-955 dark:text-white"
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
            {loading ? "Signing in..." : "SIGN IN"}
          </button>
        </form>

        <div className="text-center text-xs text-neutral-450 dark:text-neutral-455 pt-2">
          <span>Don&apos;t have an account? </span>
          <Link href="/signup" className="text-luxury-gold-500 font-semibold hover:underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[80vh] flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 font-sans">
        <div className="text-sm text-neutral-400 animate-pulse uppercase tracking-widest">
          Loading Sign In...
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
