# QUICKEEE. — 5-Screen Sneaker Storefront

A responsive 5-screen e-commerce shopping flow built for the **Quickeee Software Development Intern Engineering Assignment** (*"Build the last five screens before 'order placed'"*).

## Stack Choice
- **React 19 + TypeScript + Vite**: Fast local dev, strict type safety for pricing/coupon/checkout state, and zero-backend static deployment.
- **Persistence**: `localStorage` for bag items, applied coupon, and delivery addresses so the cart survives page refreshes.
- **Styling**: Custom CSS with editorial streetwear tokens, responsive from `360px` mobile to `1440px` desktop.

## The Five Screens
1. **01 Product Listing**: 12 sneakers with brand, name, price (`₹`), struck-through MRP, discount %, category filter, sort (featured, price low-to-high, price high-to-low, highest discount), inline size selector, skeleton loading, and empty state.
2. **02 Bag**: Variant switcher, quantity stepper, remove item, free delivery nudge (`₹999` threshold / `₹49` fee), full price breakdown, coupon link/removal, and empty bag state.
3. **03 Coupons**: 5 coupons (flat `₹` off and `%` off with cap), split into Available and Unavailable with unlock reasons, plus manual code entry and validation.
4. **04 Checkout & Payment**: Saved/new delivery address selector, sticky/side order summary, UPI (GPay, PhonePe, Paytm + ID validation), Card (4-digit grouping, MM/YY, CVV, Visa/Mastercard/RuPay detection), Net Banking, COD (under `₹5,000`), and processing state.
5. **05 Payment Success**: Animated confirmation, Order ID, amount paid, payment method, timestamp, estimated delivery date, items summary, and *Continue Shopping* (clears bag).

## Run Locally
```powershell
cd frontend
npm install
npm run dev
```

## Build for Production
```powershell
cd frontend
npm run build
```

## Thought Process, Decisions & Trade-offs
- **Single source of truth for totals**: All MRP, product discount, coupon discount, and delivery fee math lives in `src/utils/format.ts` (`calculateBagTotals`) so Bag, Coupons, and Checkout never drift out of sync.
- **No backend**: Products, coupons, and addresses are mocked in `src/data/mockData.ts`; payments are simulated with a short processing state.
- **What I'd improve with more time**: Add unit tests for `calculateBagTotals` and coupon edge cases, a wishlist/undo-remove toast, and a mock payment-failure retry path.
