import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';

const CATS = ['All', 'Abayas', 'Hijabs', 'Sets'];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const search = params.get('search') || '';
  const [sort, setSort] = useState('newest');
  const [maxPrice, setMaxPrice] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getProducts({ category, search, sort, maxPrice })
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [category, search, sort, maxPrice]);

  const setCategory = (c) => {
    const next = new URLSearchParams(params);
    c === 'All' ? next.delete('category') : next.set('category', c);
    setParams(next);
  };

  return (
    <div className="container page">
      <div className="page-head">
        <span className="eyebrow">Collection</span>
        <h1>{search ? `Results for “${search}”` : category === 'All' ? 'All products' : category}</h1>
      </div>

      <div className="toolbar">
        <div className="chips">
          {CATS.map((c) => (
            <button key={c} className={`chip ${c === category ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <div className="filters">
          <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} aria-label="Max price">
            <option value="">Any price</option>
            <option value="3000">Under Rs 3,000</option>
            <option value="8000">Under Rs 8,000</option>
            <option value="12000">Under Rs 12,000</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
            <option value="newest">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      {error && <p className="error">Could not load products: {error}</p>}
      {loading ? (
        <div className="grid">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton" />)}</div>
      ) : products.length === 0 && !error ? (
        <p className="empty">No products found. Try a different filter.</p>
      ) : (
        <div className="grid">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>
      )}
    </div>
  );
}
