import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getProduct, getProducts } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Stars from '../components/Stars.jsx';
import { money } from '../utils.js';

export default function ProductDetail() {
  const { slug } = useParams();
  const nav = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [error, setError] = useState('');
  const [color, setColor] = useState(null);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [warn, setWarn] = useState('');

  useEffect(() => {
    setProduct(null);
    setError('');
    getProduct(slug)
      .then((p) => {
        setProduct(p);
        setColor(p.colors?.[0] || null);
        setSize(p.sizes?.length === 1 ? p.sizes[0] : '');
        setQty(1);
        setImg(0);
        return getProducts({ category: p.category, limit: 5 });
      })
      .then((list) => list && setRelated(list.filter((x) => x.slug !== slug).slice(0, 4)))
      .catch((e) => setError(e.message));
  }, [slug]);

  if (error) return <div className="container empty"><h2>{error}</h2><Link className="btn" to="/shop">Back to shop</Link></div>;
  if (!product) return <div className="container page"><div className="skeleton tall" /></div>;

  const sale = product.oldPrice > product.price;
  const item = () => ({
    productId: product._id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    qty,
    size,
    color,
    category: product.category,
    image: product.images?.[0] || '',
  });

  const addToBag = () => {
    if (!size) return setWarn('Please choose a size');
    setWarn('');
    add(item());
  };
  const buyNow = () => {
    if (!size) return setWarn('Please choose a size');
    add(item());
    nav('/checkout');
  };

  const photos = product.images?.length ? product.images : [null];

  return (
    <div className="container page">
      <div className="crumbs">
        <Link to="/">Home</Link> / <Link to={`/shop?category=${product.category}`}>{product.category}</Link> / {product.name}
      </div>

      <div className="detail">
        <div className="gallery">
          <div className="main-img">
            <ProductImage product={product} colorHex={color?.hex} index={img} />
          </div>
          {photos.length > 1 && (
            <div className="thumbs">
              {photos.map((_, i) => (
                <button key={i} className={i === img ? 'active' : ''} onClick={() => setImg(i)}>
                  <ProductImage product={product} index={i} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="info">
          <small className="cat">{product.category} · {product.fabric}</small>
          <h1>{product.name}</h1>
          <Stars rating={product.rating} count={product.numReviews} />
          <div className="price-row big">
            <b>{money(product.price)}</b>
            {sale && <s>{money(product.oldPrice)}</s>}
            {sale && <span className="badge sale">Save {money(product.oldPrice - product.price)}</span>}
          </div>
          <p className="desc">{product.description}</p>

          {product.colors?.length > 0 && (
            <div className="opt">
              <label>Colour: <b>{color?.name}</b></label>
              <div className="swatch-pick">
                {product.colors.map((c) => (
                  <button key={c.name} className={color?.name === c.name ? 'active' : ''} style={{ background: c.hex }} title={c.name} onClick={() => setColor(c)} aria-label={c.name} />
                ))}
              </div>
            </div>
          )}

          <div className="opt">
            <label>Size{product.category !== 'Hijabs' && ' (length in inches)'}</label>
            <div className="size-pick">
              {product.sizes.map((s) => (
                <button key={s} className={size === s ? 'active' : ''} onClick={() => { setSize(s); setWarn(''); }}>{s}</button>
              ))}
            </div>
            {warn && <p className="error small">{warn}</p>}
          </div>

          <div className="buy-row">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
            </div>
            <button className="btn grow" onClick={addToBag} disabled={!product.inStock}>
              {product.inStock ? 'Add to bag' : 'Sold out'}
            </button>
          </div>
          <button className="btn ghost full" onClick={buyNow} disabled={!product.inStock}>Buy it now</button>

          <ul className="details">
            {product.details?.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <div className="trust">
            <span>🚚 Delivery in 3–5 days</span>
            <span>↺ 7-day exchange</span>
            <span>💵 Cash on delivery</span>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head"><h2>You may also like</h2></div>
          <div className="grid">{related.map((p) => <ProductCard key={p._id} product={p} />)}</div>
        </section>
      )}
    </div>
  );
}
