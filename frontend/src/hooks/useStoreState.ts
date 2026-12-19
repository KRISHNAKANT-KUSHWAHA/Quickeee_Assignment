import { useEffect, useMemo, useState } from 'react';
import { COUPONS, INITIAL_ADDRESSES, PRODUCTS } from '../data/mockData';
import { Address, BagItem, Coupon, OrderReceipt, Screen } from '../types/store';
import { calculateBagTotals } from '../utils/format';

const BAG_KEY = 'quickeee_bag_v1';
const COUPON_KEY = 'quickeee_coupon_v1';
const ADDRESSES_KEY = 'quickeee_addresses_v1';
const SELECTED_ADDR_KEY = 'quickeee_selected_addr_v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useStoreState() {
  const [screen, setScreen] = useState<Screen>('listing');
  const [bag, setBag] = useState<BagItem[]>(() => readJson<BagItem[]>(BAG_KEY, []));
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() =>
    readJson<string | null>(COUPON_KEY, null),
  );
  const [addresses, setAddresses] = useState<Address[]>(() =>
    readJson<Address[]>(ADDRESSES_KEY, INITIAL_ADDRESSES),
  );
  const [selectedAddressId, setSelectedAddressId] = useState<string>(() =>
    readJson<string>(SELECTED_ADDR_KEY, INITIAL_ADDRESSES[0].id),
  );
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  }, [bag]);

  useEffect(() => {
    localStorage.setItem(COUPON_KEY, JSON.stringify(appliedCouponCode));
  }, [appliedCouponCode]);

  useEffect(() => {
    localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(SELECTED_ADDR_KEY, JSON.stringify(selectedAddressId));
  }, [selectedAddressId]);

  const appliedCoupon: Coupon | null = useMemo(() => {
    if (!appliedCouponCode) return null;
    return COUPONS.find((c) => c.code === appliedCouponCode) ?? null;
  }, [appliedCouponCode]);

  const totals = useMemo(
    () => calculateBagTotals(bag, PRODUCTS, appliedCoupon),
    [bag, appliedCoupon],
  );

  const totalItems = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag],
  );

  function addToBag(productId: string, variant: string) {
    setBag((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === productId && i.variant === variant,
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { productId, variant, quantity: 1 }];
    });
  }

  function updateQuantity(productId: string, variant: string, delta: number) {
    setBag((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function changeVariant(
    productId: string,
    oldVariant: string,
    newVariant: string,
  ) {
    if (oldVariant === newVariant) return;
    setBag((prev) => {
      const moving = prev.find(
        (i) => i.productId === productId && i.variant === oldVariant,
      );
      if (!moving) return prev;
      const withoutOld = prev.filter(
        (i) => !(i.productId === productId && i.variant === oldVariant),
      );
      const existingNewIdx = withoutOld.findIndex(
        (i) => i.productId === productId && i.variant === newVariant,
      );
      if (existingNewIdx >= 0) {
        return withoutOld.map((item, idx) =>
          idx === existingNewIdx
            ? { ...item, quantity: item.quantity + moving.quantity }
            : item,
        );
      }
      return [...withoutOld, { ...moving, variant: newVariant }];
    });
  }

  function removeFromBag(productId: string, variant: string) {
    setBag((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variant === variant),
      ),
    );
  }

  function applyCoupon(code: string) {
    setAppliedCouponCode(code);
    setScreen('bag');
  }

  function removeCoupon() {
    setAppliedCouponCode(null);
  }

  function addAddress(address: Omit<Address, 'id'>) {
    const newAddr: Address = {
      ...address,
      id: `addr-${Date.now()}`,
    };
    setAddresses((prev) => [newAddr, ...prev]);
    setSelectedAddressId(newAddr.id);
  }

  function completeOrder(paymentMethodLabel: string) {
    const productMap = new Map(PRODUCTS.map((p) => [p.id, p]));
    const items = bag
      .map((item) => {
        const p = productMap.get(item.productId);
        if (!p) return null;
        return {
          name: p.name,
          brand: p.brand,
          variant: item.variant,
          quantity: item.quantity,
          price: p.price,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const deliveryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
    setReceipt({
      orderId: `QKE-${Math.floor(100000 + Math.random() * 900000)}`,
      amountPaid: totals.amountPayable,
      paymentMethodLabel,
      createdAt: new Date().toLocaleString('en-IN'),
      estimatedDelivery: deliveryDate.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      }),
      items,
    });
    setScreen('success');
  }

  function continueShopping() {
    setBag([]);
    setAppliedCouponCode(null);
    setReceipt(null);
    setScreen('listing');
  }

  return {
    screen,
    setScreen,
    bag,
    totalItems,
    appliedCoupon,
    totals,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    addAddress,
    addToBag,
    updateQuantity,
    changeVariant,
    removeFromBag,
    applyCoupon,
    removeCoupon,
    completeOrder,
    receipt,
    continueShopping,
  };
}
