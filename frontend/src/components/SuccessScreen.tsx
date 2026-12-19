import { OrderReceipt } from '../types/store';
import { formatINR } from '../utils/format';

interface SuccessScreenProps {
  receipt: OrderReceipt;
  onContinueShopping: () => void;
}

export function SuccessScreen({
  receipt,
  onContinueShopping,
}: SuccessScreenProps) {
  return (
    <section className="screen success-screen">
      <div className="success-card">
        <div className="success-badge" aria-hidden="true">
          ✓
        </div>
        <h1>Order Placed!</h1>
        <p className="muted-sm">
          Your sneakers are locked in and getting packed.
        </p>

        <dl className="receipt-meta">
          <div>
            <dt>Order ID</dt>
            <dd>
              <code>{receipt.orderId}</code>
            </dd>
          </div>
          <div>
            <dt>Amount Paid</dt>
            <dd>
              <strong>{formatINR(receipt.amountPaid)}</strong>
            </dd>
          </div>
          <div>
            <dt>Payment Method</dt>
            <dd>{receipt.paymentMethodLabel}</dd>
          </div>
          <div>
            <dt>Date &amp; Time</dt>
            <dd>{receipt.createdAt}</dd>
          </div>
          <div>
            <dt>Estimated Delivery</dt>
            <dd>{receipt.estimatedDelivery}</dd>
          </div>
        </dl>

        <div className="receipt-items">
          <h2>Items Summary</h2>
          <ul>
            {receipt.items.map((item, idx) => (
              <li key={`${item.name}-${idx}`}>
                <span>
                  {item.brand} {item.name} ({item.variant}) × {item.quantity}
                </span>
                <strong>{formatINR(item.price * item.quantity)}</strong>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="btn-primary full-w"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </div>
    </section>
  );
}
