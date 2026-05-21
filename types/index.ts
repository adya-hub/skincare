export interface User {
  id: string;
  name?: string | null;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  createdAt: Date;
  updatedAt?: Date;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number | null;
  discountPrice?: number | null;
  images: string[];
  stock: number;
  ingredients?: string | string[] | null;
  howToUse?: string | null;
  beforeAfter?: string[]; // [beforeImg, afterImg]
  categoryId: string;
  category?: Category;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product?: Product;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId?: string | null;
  user?: User | null;
  items?: OrderItem[];
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  total: number;
  addressId?: string | null;
  shippingAddress?: Address | null;
  paymentId?: string | null;
  paymentStatus: "UNPAID" | "PAID" | "FAILED";
  couponCode?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  type: "PERCENTAGE" | "FLAT";
  expiresAt: Date;
  active: boolean;
  createdAt: Date;
}

export interface Address {
  id: string;
  userId: string;
  name: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface Review {
  id: string;
  userId: string;
  user?: User;
  productId: string;
  product?: Product;
  rating: number;
  comment?: string | null;
  createdAt: Date;
}

export interface WishlistItem {
  id: string;
  userId: string;
  productId: string;
  product?: Product;
  createdAt: Date;
}
