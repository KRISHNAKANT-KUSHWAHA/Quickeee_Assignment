import { PRODUCTS } from '../data/mockData';
import { BagItem, Coupon } from '../types/store';
import { BagTotals, formatINR } from '../utils/format';

interface BagScreenProps {
  bag: BagItem[];
  totals: BagTotals;
  appliedCoupon: Coupon | null;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onChangeVariant: (
    productId: string,
    oldVariant: string,
    newVariant: string,
  ) => void;
  onRemove: (productId: string, variant: string) => void;
  onOpenCoupons: () => void;
  onRemoveCoupon: () => void;
  onProceedToCheckout: () => void;
  onBackToListing: () => void;
}

export function BagScreen({
  bag,
  totals,
  appliedCoupon,
  onUpdateQuantity,
  onChangeVariant,
  onRemove,
  onOpenCoupons,
  onRemoveCoupon,
  onProceedToCheckout,
  onBackToListing,
}: BagScreenProps) {
  const productMap = new Map(PRODUCTS.map((p) => [p.id, p]));

  if (bag.length === 0) {
    return (
      <section className="screen">
        <div className="empty-box">
          <h2>Your bag is empty</h2>
          <p>Looks like you haven&apos;t picked your pair yet.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={onBackToListing}
          >
            Browse Sneakers
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="screen">
      <div className="screen-head">
        <button type="button" className="btn-ghost" onClick={onBackToListing}>
          ← Continue shopping
        </button>
        <h1>Your Bag</h1>
      </div>

      {totals.amountForFreeDelivery > 0 ? (
        <div className="delivery-nudge">
          Add <strong>{formatINR(totals.amountForFreeDelivery)}</strong> more for
          free delivery
        </div>
      ) : (
        <div className="delivery-nudge success">
          You unlocked <strong>FREE delivery</strong>!
        </div>
      )}

      <div className="two-col-layout">
        <div className="bag-list">
          {bag.map((item) => {
            const product = productMap.get(item.productId);
            if (!product) return null;

            return (
              <article
                key={`${item.productId}-${item.variant}`}
                className="bag-item-card"
              >
                <img src={product.image} alt={product.name} />
                <div className="bag-item-info">
                  <div className="bag-item-top">
                    <div>
                      <span className="brand-label">{product.brand}</span>
                      <h3>{product.name}</h3>
                    </div>
                    <strong className="price">
                      {formatINR(product.price * item.quantity)}
                    </strong>
                  </div>

                  <div className="bag-item-controls">
                    <label className="inline-select">
                      Size
                      <select
                        value={item.variant}
                        onChange={(e) =>
                          onChangeVariant(
                            item.productId,
                            item.variant,
                            e.target.value,
                          )
                        }
                      >
                        {product.variants.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="stepper" aria-label="Quantity">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.productId, item.variant, -1)
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.productId, item.variant, 1)
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn-link-danger"
                      onClick={() => onRemove(item.productId, item.variant)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="summary-card">
          <div className="coupon-box">
            {appliedCoupon ? (
              <div className="applied-coupon">
                <div>
                  <span className="coupon-tag">{appliedCoupon.code}</span>
                  <p className="muted-sm">
                    Saved {formatINR(totals.couponDiscount)}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-link-danger"
                  onClick={onRemoveCoupon}
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn-outline full-w"
                onClick={onOpenCoupons}
              >
                Apply Coupon →
              </button>
            )}
          </div>

          <h2>Price Breakdown</h2>
          <dl className="breakdown-list">
            <div>
              <dt>Total MRP</dt>
              <dd>{formatINR(totals.totalMrp)}</dd>
            </div>
            <div>
              <dt>Product Discount</dt>
              <dd className="text-green">
                −{formatINR(totals.productDiscount)}
              </dd>
            </div>
            {totals.couponDiscount > 0 && (
              <div>
                <dt>Coupon Discount</dt>
                <dd className="text-green">
                  −{formatINR(totals.couponDiscount)}
                </dd>
              </div>
            )}
            <div>
              <dt>Delivery Fee</dt>
              <dd>
                {totals.deliveryFee === 0 ? (
                  <span className="text-green">FREE</span>
                ) : (
                  formatINR(totals.deliveryFee)
                )}
              </dd>
            </div>
            <div className="total-row">
              <dt>Amount Payable</dt>
              <dd>{formatINR(totals.amountPayable)}</dd>
            </div>
          </dl>

          <button
            type="button"
            className="btn-primary full-w"
            onClick={onProceedToCheckout}
          >
            Proceed to Checkout · {formatINR(totals.amountPayable)}
          </button>
        </aside>
      </div>
    </section>
  );
}
