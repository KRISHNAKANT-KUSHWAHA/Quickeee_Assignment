import { FormEvent, useMemo, useState } from 'react';
import { Address, PaymentMethodType } from '../types/store';
import { BagTotals, formatINR } from '../utils/format';

interface CheckoutScreenProps {
  totals: BagTotals;
  itemCount: number;
  addresses: Address[];
  selectedAddressId: string;
  onSelectAddress: (id: string) => void;
  onAddAddress: (address: Omit<Address, 'id'>) => void;
  onPay: (paymentMethodLabel: string) => void;
  onBackToBag: () => void;
}

const POPULAR_BANKS = ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank'];
const ALL_BANKS = [
  'HDFC Bank',
  'ICICI Bank',
  'SBI',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Yes Bank',
  'Bank of Baroda',
  'Punjab National Bank',
];

function detectCardNetwork(digits: string): 'Visa' | 'Mastercard' | 'RuPay' | null {
  if (/^4/.test(digits)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^(60|65|81|82)/.test(digits)) return 'RuPay';
  return null;
}

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function CheckoutScreen({
  totals,
  itemCount,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
  onPay,
  onBackToBag,
}: CheckoutScreenProps) {
  const [showAddressList, setShowAddressList] = useState(false);
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    name: '',
    phone: '',
    line1: '',
    city: '',
    pincode: '',
  });

  const [method, setMethod] = useState<PaymentMethodType>('upi');
  const [upiApp, setUpiApp] = useState('Google Pay');
  const [upiId, setUpiId] = useState('');

  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];
  const codAllowed = totals.amountPayable < 5000;

  const cardDigits = cardNumber.replace(/\D/g, '');
  const cardNetwork = detectCardNetwork(cardDigits);

  const isMethodValid = useMemo(() => {
    if (method === 'upi') {
      return /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim());
    }
    if (method === 'card') {
      const validExpiry = /^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry);
      const validCvv = /^\d{3,4}$/.test(cardCvv);
      return (
        cardDigits.length === 16 &&
        validExpiry &&
        validCvv &&
        cardName.trim().length >= 2
      );
    }
    if (method === 'netbanking') {
      return selectedBank.length > 0;
    }
    return codAllowed;
  }, [
    method,
    upiId,
    cardDigits.length,
    cardExpiry,
    cardCvv,
    cardName,
    selectedBank,
    codAllowed,
  ]);

  function handleSaveAddress(event: FormEvent) {
    event.preventDefault();
    if (
      !newAddr.name.trim() ||
      !newAddr.phone.trim() ||
      !newAddr.line1.trim() ||
      !newAddr.city.trim() ||
      !newAddr.pincode.trim()
    ) {
      return;
    }
    onAddAddress(newAddr);
    setNewAddr({
      label: 'Home',
      name: '',
      phone: '',
      line1: '',
      city: '',
      pincode: '',
    });
    setShowNewAddress(false);
    setShowAddressList(false);
  }

  function handlePayClick() {
    if (!isMethodValid || processing) return;
    setProcessing(true);
    setPaymentError(null);

    let label = 'Cash on Delivery';
    if (method === 'upi') {
      label = `UPI (${upiApp} · ${upiId.trim()})`;
    } else if (method === 'card') {
      label = `${cardNetwork ?? 'Card'} ending •••• ${cardDigits.slice(-4)}`;
    } else if (method === 'netbanking') {
      label = `Net Banking (${selectedBank})`;
    }

    window.setTimeout(() => {
      if (method === 'upi' && upiId.trim().toLowerCase() === 'fail@upi') {
        setProcessing(false);
        setPaymentError('Your UPI app could not complete this payment. Check the ID or try another method.');
        return;
      }
      onPay(label);
    }, 1100);
  }

  return (
    <section className="screen checkout-screen">
      <div className="screen-head">
        <button
          type="button"
          className="btn-ghost"
          onClick={onBackToBag}
          disabled={processing}
        >
          ← Back to Bag
        </button>
        <h1>Checkout &amp; Payment</h1>
      </div>

      <div className="two-col-layout">
        <div className="checkout-main">
          <div className="panel">
            <div className="panel-head">
              <h2>Delivery Address</h2>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setShowAddressList((v) => !v)}
              >
                {showAddressList ? 'Close' : 'Change'}
              </button>
            </div>

            {selectedAddress && (
              <div className="address-preview">
                <span className="coupon-tag">{selectedAddress.label}</span>
                <strong>{selectedAddress.name}</strong>
                <p>
                  {selectedAddress.line1}, {selectedAddress.city} -{' '}
                  {selectedAddress.pincode}
                </p>
                <p className="muted-sm">Phone: {selectedAddress.phone}</p>
              </div>
            )}

            {showAddressList && (
              <div className="address-drawer">
                {addresses.map((addr) => (
                  <label key={addr.id} className="address-option">
                    <input
                      type="radio"
                      name="address"
                      checked={addr.id === selectedAddressId}
                      onChange={() => {
                        onSelectAddress(addr.id);
                        setShowAddressList(false);
                      }}
                    />
                    <div>
                      <strong>
                        {addr.label} · {addr.name}
                      </strong>
                      <p className="muted-sm">
                        {addr.line1}, {addr.city} - {addr.pincode}
                      </p>
                    </div>
                  </label>
                ))}
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setShowNewAddress((v) => !v)}
                >
                  + Add New Address
                </button>

                {showNewAddress && (
                  <form className="new-addr-form" onSubmit={handleSaveAddress}>
                    <input
                      placeholder="Full Name"
                      value={newAddr.name}
                      onChange={(e) =>
                        setNewAddr((p) => ({ ...p, name: e.target.value }))
                      }
                      required
                    />
                    <input
                      placeholder="Phone (10 digits)"
                      value={newAddr.phone}
                      onChange={(e) =>
                        setNewAddr((p) => ({ ...p, phone: e.target.value }))
                      }
                      required
                    />
                    <input
                      placeholder="Street / House / Area"
                      value={newAddr.line1}
                      onChange={(e) =>
                        setNewAddr((p) => ({ ...p, line1: e.target.value }))
                      }
                      required
                    />
                    <div className="grid-2">
                      <input
                        placeholder="City"
                        value={newAddr.city}
                        onChange={(e) =>
                          setNewAddr((p) => ({ ...p, city: e.target.value }))
                        }
                        required
                      />
                      <input
                        placeholder="Pincode"
                        value={newAddr.pincode}
                        onChange={(e) =>
                          setNewAddr((p) => ({ ...p, pincode: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <button type="submit" className="btn-primary">
                      Save &amp; Use Address
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          <div className="panel">
            <h2>Payment Method</h2>
            <div className="payment-tabs" role="tablist">
              {(
                [
                  ['upi', 'UPI'],
                  ['card', 'Card'],
                  ['netbanking', 'Net Banking'],
                  ['cod', 'Cash on Delivery'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={method === key}
                  className={method === key ? 'pay-tab active' : 'pay-tab'}
                  onClick={() => setMethod(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {method === 'upi' && (
              <div className="pay-body">
                <div className="chip-group">
                  {['Google Pay', 'PhonePe', 'Paytm'].map((app) => (
                    <button
                      key={app}
                      type="button"
                      className={upiApp === app ? 'chip active' : 'chip'}
                      onClick={() => setUpiApp(app)}
                    >
                      {app}
                    </button>
                  ))}
                </div>
                <label className="field-label">
                  UPI ID
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="e.g. aarav@okicici"
                  />
                </label>
                {upiId.length > 0 && !isMethodValid && (
                  <p className="inline-error">
                    Enter a valid UPI ID (e.g. name@bank).
                  </p>
                )}
              </div>
            )}

            {method === 'card' && (
              <div className="pay-body">
                <label className="field-label">
                  Card Number {cardNetwork ? `(${cardNetwork})` : ''}
                  <input
                    type="text"
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={(e) =>
                      setCardNumber(formatCardNumber(e.target.value))
                    }
                    placeholder="1234 5678 9012 3456"
                  />
                </label>
                <div className="grid-2">
                  <label className="field-label">
                    Expiry (MM/YY)
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cardExpiry}
                      onChange={(e) =>
                        setCardExpiry(formatExpiry(e.target.value))
                      }
                      placeholder="MM/YY"
                    />
                  </label>
                  <label className="field-label">
                    CVV
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) =>
                        setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))
                      }
                      placeholder="123"
                    />
                  </label>
                </div>
                <label className="field-label">
                  Name on Card
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Aarav Sharma"
                  />
                </label>
              </div>
            )}

            {method === 'netbanking' && (
              <div className="pay-body">
                <div className="chip-group">
                  {POPULAR_BANKS.map((bank) => (
                    <button
                      key={bank}
                      type="button"
                      className={selectedBank === bank ? 'chip active' : 'chip'}
                      onClick={() => setSelectedBank(bank)}
                    >
                      {bank}
                    </button>
                  ))}
                </div>
                <label className="field-label">
                  All Banks
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                  >
                    {ALL_BANKS.map((bank) => (
                      <option key={bank} value={bank}>
                        {bank}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            {method === 'cod' && (
              <div className="pay-body">
                {codAllowed ? (
                  <p>
                    Pay in cash or UPI when your sneakers arrive. Available for
                    orders under ₹5,000.
                  </p>
                ) : (
                  <p className="inline-error">
                    Cash on Delivery is only available for orders under ₹5,000.
                  </p>
                )}
              </div>
            )}
            {paymentError && <p className="payment-error" role="alert">{paymentError}</p>}
          </div>
        </div>

        <aside className="summary-card sticky-summary">
          <h2>Order Summary ({itemCount} items)</h2>
          <dl className="breakdown-list">
            <div>
              <dt>Total MRP</dt>
              <dd>{formatINR(totals.totalMrp)}</dd>
            </div>
            <div>
              <dt>Savings</dt>
              <dd className="text-green">
                −{formatINR(totals.productDiscount + totals.couponDiscount)}
              </dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>
                {totals.deliveryFee === 0
                  ? 'FREE'
                  : formatINR(totals.deliveryFee)}
              </dd>
            </div>
            <div className="total-row">
              <dt>Payable</dt>
              <dd>{formatINR(totals.amountPayable)}</dd>
            </div>
          </dl>

          <button
            type="button"
            className="btn-primary full-w"
            disabled={!isMethodValid || processing}
            onClick={handlePayClick}
          >
            {processing
              ? 'Processing Payment...'
              : `Pay ${formatINR(totals.amountPayable)}`}
          </button>
        </aside>
      </div>
    </section>
  );
}
