import { FormEvent, useState } from 'react';
import { COUPONS } from '../data/mockData';
import { Coupon } from '../types/store';
import { calculateCouponDiscount, formatINR } from '../utils/format';

interface CouponsScreenProps {
  subtotal: number;
  appliedCoupon: Coupon | null;
  onApplyCoupon: (code: string) => void;
  onBackToBag: () => void;
}

export function CouponsScreen({
  subtotal,
  appliedCoupon,
  onApplyCoupon,
  onBackToBag,
}: CouponsScreenProps) {
  const [manualCode, setManualCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedCode, setExpandedCode] = useState<string | null>(null);

  const available = COUPONS.filter((c) => subtotal >= c.minOrder);
  const unavailable = COUPONS.filter((c) => subtotal < c.minOrder);
  const bestCoupon = available.reduce<Coupon | null>((best, coupon) =>
    !best || calculateCouponDiscount(coupon, subtotal) > calculateCouponDiscount(best, subtotal) ? coupon : best,
  null);

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode((current) => current === code ? null : current), 1200);
    } catch {
      setError('Could not copy the code. You can enter it manually.');
    }
  }

  function handleManualSubmit(event: FormEvent) {
    event.preventDefault();
    const normalized = manualCode.trim().toUpperCase();
    if (!normalized) {
      setError('Enter a coupon code.');
      return;
    }
    const found = COUPONS.find((c) => c.code === normalized);
    if (!found) {
      setError(`Coupon "${normalized}" is not valid.`);
      return;
    }
    if (subtotal < found.minOrder) {
      setError(
        `Add ${formatINR(found.minOrder - subtotal)} more to unlock ${found.code}.`,
      );
      return;
    }
    setError(null);
    onApplyCoupon(found.code);
  }

  return (
    <section className="screen">
      <div className="screen-head">
        <button type="button" className="btn-ghost" onClick={onBackToBag}>
          ← Back to Bag
        </button>
        <h1>Coupons</h1>
      </div>

      <form className="manual-coupon-form" onSubmit={handleManualSubmit}>
        <input
          type="text"
          value={manualCode}
          onChange={(e) => setManualCode(e.target.value)}
          placeholder="Enter coupon code (e.g. KICK200)"
          aria-label="Coupon code"
        />
        <button type="submit" className="btn-primary">
          Apply
        </button>
      </form>
      {error && <p className="inline-error">{error}</p>}

      <div className="coupon-section">
        <h2>Available ({available.length})</h2>
        {available.length === 0 ? (
          <p className="muted-sm">No coupons unlocked yet for this bag total.</p>
        ) : (
          <div className="coupon-grid">
            {available.map((coupon) => {
              const savings = calculateCouponDiscount(coupon, subtotal);
              const isApplied = appliedCoupon?.code === coupon.code;
              return (
                <article key={coupon.code} className="coupon-card">
                  <div className="coupon-top">
                    <span className="coupon-tag">{coupon.code}</span>
                    <span className="text-green">
                      Save {formatINR(savings)}
                    </span>
                  </div>
                  {bestCoupon?.code === coupon.code && <span className="best-offer">Best offer</span>}
                  <h3>{coupon.title}</h3>
                  <p>{coupon.description}</p>
                  <div className="coupon-meta">
                    <span>Min order: {formatINR(coupon.minOrder)}</span>
                    <span>Expires: {coupon.expiry}</span>
                  </div>
                  <button type="button" className="coupon-link" onClick={() => setExpandedCode(expandedCode === coupon.code ? null : coupon.code)}>{expandedCode === coupon.code ? 'Hide terms' : 'View terms'}</button>
                  {expandedCode === coupon.code && <p className="coupon-terms">One coupon per order. Discount is applied to merchandise subtotal only.</p>}
                  <button type="button" className="coupon-link" onClick={() => void copyCode(coupon.code)}>{copiedCode === coupon.code ? 'Copied ✓' : 'Copy code'}</button>
                  <button
                    type="button"
                    className={isApplied ? 'btn-added full-w' : 'btn-primary full-w'}
                    onClick={() => onApplyCoupon(coupon.code)}
                  >
                    {isApplied ? 'Applied ✓' : 'Apply Coupon'}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="coupon-section">
        <h2>Unavailable ({unavailable.length})</h2>
        <div className="coupon-grid">
          {unavailable.map((coupon) => (
            <article key={coupon.code} className="coupon-card muted">
              <div className="coupon-top">
                <span className="coupon-tag">{coupon.code}</span>
                <span className="unlock-reason">
                  Add {formatINR(coupon.minOrder - subtotal)} more to unlock
                </span>
              </div>
              <h3>{coupon.title}</h3>
              <p>{coupon.description}</p>
              <div className="coupon-meta">
                <span>Min order: {formatINR(coupon.minOrder)}</span>
                <span>Expires: {coupon.expiry}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
