import { BagScreen } from './components/BagScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { CouponsScreen } from './components/CouponsScreen';
import { ProductListingScreen } from './components/ProductListingScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { useStoreState } from './hooks/useStoreState';

export default function App() {
  const store = useStoreState();
  const isShopping = store.screen === 'listing';

  return <div className="app-shell">
    <header className="site-header">
      <button className="wordmark" type="button" onClick={() => store.setScreen('listing')} aria-label="Kicks Theory home">KICKS<span>THEORY</span></button>
      <nav aria-label="Primary navigation">
        <button className={isShopping ? 'nav-link active' : 'nav-link'} type="button" onClick={() => store.setScreen('listing')}>Shop</button>
        <button className={store.screen === 'bag' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => store.setScreen('bag')}><span aria-hidden="true">👜</span><span className="sr-only">Bag, </span> <span className="bag-count">{store.totalItems}</span></button>
      </nav>
    </header>

    {store.screen === 'listing' && <ProductListingScreen onAddToBag={store.addToBag} />}
    {store.screen === 'bag' && <BagScreen bag={store.bag} totals={store.totals} appliedCoupon={store.appliedCoupon} onUpdateQuantity={store.updateQuantity} onChangeVariant={store.changeVariant} onRemove={store.removeFromBag} onOpenCoupons={() => store.setScreen('coupons')} onRemoveCoupon={store.removeCoupon} onProceedToCheckout={() => store.setScreen('checkout')} onBackToListing={() => store.setScreen('listing')} />}
    {store.screen === 'coupons' && <CouponsScreen subtotal={store.totals.subtotal} appliedCoupon={store.appliedCoupon} onApplyCoupon={store.applyCoupon} onBackToBag={() => store.setScreen('bag')} />}
    {store.screen === 'checkout' && <CheckoutScreen totals={store.totals} itemCount={store.totalItems} addresses={store.addresses} selectedAddressId={store.selectedAddressId} onSelectAddress={store.setSelectedAddressId} onAddAddress={store.addAddress} onPay={store.completeOrder} onBackToBag={() => store.setScreen('bag')} />}
    {store.screen === 'success' && store.receipt && <SuccessScreen receipt={store.receipt} onContinueShopping={store.continueShopping} />}
    <footer className="site-footer">Made with <span aria-label="love">♥</span> by Krishnakant</footer>
  </div>;
}
