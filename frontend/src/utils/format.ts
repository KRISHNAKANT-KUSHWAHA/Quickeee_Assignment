import { BagItem, Coupon, Product } from '../types/store';

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function getDiscountPercent(price: number, mrp: number): number {
  if (mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function calculateCouponDiscount(
  coupon: Coupon | null,
  subtotal: number,
): number {
  if (!coupon || subtotal < coupon.minOrder) return 0;
  if (coupon.type === 'flat') {
    return Math.min(coupon.value, subtotal);
  }
  const raw = Math.round((subtotal * coupon.value) / 100);
  return coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
}

export interface BagTotals {
  totalMrp: number;
  subtotal: number;
  productDiscount: number;
  couponDiscount: number;
  deliveryFee: number;
  amountPayable: number;
  freeDeliveryThreshold: number;
  amountForFreeDelivery: number;
}

export function calculateBagTotals(
  bag: BagItem[],
  products: Product[],
  coupon: Coupon | null,
): BagTotals {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let totalMrp = 0;
  let subtotal = 0;

  for (const item of bag) {
    const product = productMap.get(item.productId);
    if (!product) continue;
    totalMrp += product.mrp * item.quantity;
    subtotal += product.price * item.quantity;
  }

  const productDiscount = Math.max(0, totalMrp - subtotal);
  const couponDiscount = calculateCouponDiscount(coupon, subtotal);
  const afterCoupon = Math.max(0, subtotal - couponDiscount);
  const freeDeliveryThreshold = 999;
  const deliveryFee =
    bag.length === 0 || afterCoupon >= freeDeliveryThreshold ? 0 : 49;
  const amountPayable = afterCoupon + deliveryFee;
  const amountForFreeDelivery =
    bag.length === 0 || afterCoupon >= freeDeliveryThreshold
      ? 0
      : freeDeliveryThreshold - afterCoupon;

  return {
    totalMrp,
    subtotal,
    productDiscount,
    couponDiscount,
    deliveryFee,
    amountPayable,
    freeDeliveryThreshold,
    amountForFreeDelivery,
  };
}
