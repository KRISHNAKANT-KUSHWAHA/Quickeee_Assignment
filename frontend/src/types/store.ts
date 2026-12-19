export type Screen = 'listing' | 'bag' | 'coupons' | 'checkout' | 'success';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount-desc';

export interface Product {
  id: string;
  brand: string;
  name: string;
  category: 'Runners' | 'High-Tops' | 'Court' | 'Trail';
  price: number;
  mrp: number;
  image: string;
  variants: string[];
}

export interface BagItem {
  productId: string;
  variant: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  type: 'flat' | 'percent';
  value: number;
  maxDiscount?: number;
  minOrder: number;
  expiry: string;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  line1: string;
  city: string;
  pincode: string;
}

export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'cod';

export interface OrderReceipt {
  orderId: string;
  amountPaid: number;
  paymentMethodLabel: string;
  createdAt: string;
  estimatedDelivery: string;
  items: Array<{
    name: string;
    brand: string;
    variant: string;
    quantity: number;
    price: number;
  }>;
}
