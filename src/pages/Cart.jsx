import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import ProductImage from '../components/ProductImage.jsx';
import { money, FREE_SHIPPING_ABOVE } from '../utils.js';

export default function Cart() {
  const { items, remove, setQty, subtotal, shipping, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="container empty">
        <h1>Your bag is empty</h1>
        <p>Discover our abayas and hijabs and add your favourites.</p>
        <Link className="btn" to="/shop">Start shopping</Link>
      </div>
    );
  }

  const remaining = FREE_SHIPPING_ABOVE - subtotal;

  return (
    <div className="container page">
      <div className="page-head"><h1>Shopping bag</h1></div>

      <div className="free-ship">
        {remaining > 0 ? <>Add <b>{money(remaining)}</b> more for free delivery</> : <>🎉 You have unlocked <b>free delivery</b></>}
        <div className="bar"><i style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_ABOVE) * 100)}%` }} /></div>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((i) => (
            <div className="cart-item" key={i.key}>
              <Link to={`/product/${i.slug}`} className="thumb">
                <ProductImage product={{ name: i.name, images: i.image ? [i.image] : [], category: i.category, colors: [] }} colorHex={i.color?.hex} />
              </Link>
              <div className="ci-info">
                <Link to={`/product/${i.slug}`}><h3>{i.name}</h3></Link>
                <small>{i.color?.name} · Size {i.size}</small>
                <div className="qty small">
                  <button onClick={() => setQty(i.key, i.qty - 1)}>−</button>
                  <span>{i.qty}</span>
                  <button onClick={() => setQty(i.key, i.qty + 1)}>+</button>
                </div>
              </div>
              <div className="ci-price">
                <b>{money(i.price * i.qty)}</b>
                <button className="link" onClick={() => remove(i.key)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h3>Order summary</h3>
          <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="row"><span>Delivery</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
          <div className="row total"><span>Total</span><span>{money(total)}</span></div>
          <Link to="/checkout" className="btn full">Checkout</Link>
          <Link to="/shop" className="link center-link">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
