import { useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/mockData';
import { Product, SortOption } from '../types/store';
import { formatINR, getDiscountPercent } from '../utils/format';

interface ProductListingScreenProps {
  onAddToBag: (productId: string, variant: string) => void;
}

const CATEGORIES = ['All', 'Runners', 'High-Tops', 'Court', 'Trail'] as const;

export function ProductListingScreen({
  onAddToBag,
}: ProductListingScreenProps) {
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.variants[0]])),
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 300);
    return () => window.clearTimeout(timer);
  }, []);

  const visibleProducts = useMemo(() => {
    const filtered =
      category === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === category);

    const copy = [...filtered];
    if (sortBy === 'price-asc') {
      copy.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      copy.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount-desc') {
      copy.sort(
        (a, b) =>
          getDiscountPercent(b.price, b.mrp) -
          getDiscountPercent(a.price, a.mrp),
      );
    }
    return copy;
  }, [category, sortBy]);

  function handleAdd(product: Product) {
    const variant = selectedVariants[product.id] ?? product.variants[0];
    onAddToBag(product.id, variant);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 900);
  }

  return (
    <section className="screen">
      <div className="hero-strip">
        <div>
          <p className="eyebrow">DROP 04 · STREET &amp; PERFORMANCE</p>
          <h1>Built for the pavement.</h1>
        </div>
        <p className="hero-sub">
          Free delivery on orders above ₹999. Pick your size and go.
        </p>
      </div>

      <div className="toolbar">
        <div className="chip-group" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={category === cat ? 'chip active' : 'chip'}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="sort-control">
          <span>Sort</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount-desc">Highest Discount</option>
          </select>
        </label>
      </div>

      {loading ? (
        <div className="product-grid" aria-busy="true">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="product-card skeleton-card">
              <div className="skeleton-img" />
              <div className="skeleton-line short" />
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
            </div>
          ))}
        </div>
      ) : visibleProducts.length === 0 ? (
        <div className="empty-box">
          <h2>No sneakers found</h2>
          <p>Try switching to another category.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setCategory('All')}
          >
            Show All
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {visibleProducts.map((product) => {
            const discount = getDiscountPercent(product.price, product.mrp);
            const activeVariant =
              selectedVariants[product.id] ?? product.variants[0];
            const isAdded = justAddedId === product.id;

            return (
              <article key={product.id} className="product-card">
                <div className="product-img-wrap">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {discount > 0 && (
                    <span className="discount-tag">{discount}% OFF</span>
                  )}
                </div>

                <div className="product-body">
                  <span className="brand-label">{product.brand}</span>
                  <h2 className="product-name">{product.name}</h2>

                  <div className="price-row">
                    <strong className="price">{formatINR(product.price)}</strong>
                    {product.mrp > product.price && (
                      <span className="mrp">{formatINR(product.mrp)}</span>
                    )}
                  </div>

                  <div className="variant-row" role="group" aria-label={`Size for ${product.name}`}>
                    {product.variants.map((variant) => (
                      <button
                        key={variant}
                        type="button"
                        className={
                          activeVariant === variant
                            ? 'variant-pill active'
                            : 'variant-pill'
                        }
                        onClick={() =>
                          setSelectedVariants((prev) => ({
                            ...prev,
                            [product.id]: variant,
                          }))
                        }
                      >
                        {variant}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={isAdded ? 'btn-added full-w' : 'btn-primary full-w'}
                    onClick={() => handleAdd(product)}
                  >
                    {isAdded ? 'Added to Bag ✓' : 'Add to Bag'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
