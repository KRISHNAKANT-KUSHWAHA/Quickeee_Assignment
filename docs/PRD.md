# Quickeee — Product Requirements Document

## 1. Summary
Build the last five screens before "order placed" for a responsive online sneaker store (`360px` mobile to `1440px` desktop) with no backend (mocked JSON + `localStorage` persistence) and Indian Rupee (`₹`) formatting throughout.

## 2. The Five Screens
1. **01 Product Listing**: 12+ products with image, brand, name, price, struck-through MRP, discount %, category filter, sort (price both ways, discount), inline variant selector, bag icon with live count, loading/empty states.
2. **02 Bag**: Item variant change, quantity stepper, remove, price breakdown (total MRP, product discount, coupon discount, delivery fee `₹49` / free above `₹999` with *"Add ₹X more"*), coupon link/removal, empty state.
3. **03 Coupons**: 5+ coupons (flat + percentage with cap), Available vs. Unavailable with unlock reason, manual code entry with validation, one coupon at a time.
4. **04 Checkout & Payment**: Saved/new address, sticky/side order summary, UPI (app + ID validation), Card (4-digit grouping, MM/YY, CVV, Visa/Mastercard/RuPay detection), Net Banking, COD (under `₹5,000`), Pay button with exact amount & processing state.
5. **05 Payment Success**: Animated confirmation, Order ID, amount paid, payment method, timestamp, items summary, estimated delivery, *Continue Shopping* (clears bag).
