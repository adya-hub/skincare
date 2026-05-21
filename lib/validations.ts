import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export const SignupSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
});

export const VerifyOTPSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  otp: z.string().length(6, { message: "OTP must be exactly 6 digits" }),
});

export const AddressSchema = z.object({
  name: z.string().min(2, { message: "Full name is required" }),
  street: z.string().min(5, { message: "Street address is required" }),
  city: z.string().min(2, { message: "City is required" }),
  state: z.string().min(2, { message: "State is required" }),
  postalCode: z.string().min(5, { message: "Postal/Zip Code is required" }),
  country: z.string().min(2, { message: "Country is required" }),
  phone: z.string().min(10, { message: "Phone number is required" }),
  isDefault: z.boolean().default(false),
});

export const ProductSchema = z.object({
  name: z.string().min(2, { message: "Product name is required" }),
  description: z.string().min(10, { message: "Description must be at least 10 characters" }),
  price: z.number().positive({ message: "Price must be positive" }),
  discountPrice: z.number().nonnegative().nullable().optional(),
  images: z.array(z.string()).min(1, { message: "At least one product image is required" }),
  stock: z.number().int().nonnegative({ message: "Stock cannot be negative" }),
  ingredients: z.array(z.string()).default([]),
  howToUse: z.string().optional(),
  beforeAfter: z.array(z.string()).max(2).default([]),
  categoryId: z.string().min(1, { message: "Category is required" }),
});

export const ReviewSchema = z.object({
  rating: z.number().int().min(1).max(5, { message: "Rating must be between 1 and 5" }),
  comment: z.string().min(5, { message: "Review comment must be at least 5 characters" }),
});

export const CouponSchema = z.object({
  code: z.string().min(3, { message: "Code must be at least 3 characters" }).toUpperCase(),
  discount: z.number().positive({ message: "Discount must be positive" }),
  type: z.enum(["PERCENTAGE", "FLAT"]),
  expiryDate: z.date().optional(),
  active: z.boolean().default(true),
});
export type LoginInput = z.infer<typeof LoginSchema>;
export type SignupInput = z.infer<typeof SignupSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
export type VerifyOTPInput = z.infer<typeof VerifyOTPSchema>;
export type AddressInput = z.infer<typeof AddressSchema>;
export type ProductInput = z.infer<typeof ProductSchema>;
export type ReviewInput = z.infer<typeof ReviewSchema>;
export type CouponInput = z.infer<typeof CouponSchema>;
