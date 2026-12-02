import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import Stars from './Stars.jsx';
import { money } from '../utils.js';

export default function ProductCard({ product }) {
  const sale = product.oldPrice > product.price;
  const off = sale ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <Link to={`/product/${product.slug}`} className="card">
      <div className="card-img">
        <ProductImage product={product} />
        <div className="badges">
          {sale && <span className="badge sale">-{off}%</span>}
          {product.isNew && <span className="badge new">New</span>}
        </div>
        <span className="quick">View details</span>
      </div>
      <div className="card-body">
        <small className="cat">{product.category}</small>
        <h3>{product.name}</h3>
        <div className="swatches">
          {product.colors?.slice(0, 5).map((c) => (
            <i key={c.name} style={{ background: c.hex }} title={c.name} />
          ))}
        </div>
        <div className="price-row">
          <b>{money(product.price)}</b>
          {sale && <s>{money(product.oldPrice)}</s>}
          <Stars rating={product.rating} />
        </div>
      </div>
    </Link>
  );
}
