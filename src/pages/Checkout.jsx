import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { createOrder } from '../api.js';
import { money } from '../utils.js';

export default function Checkout() {
  const { items, subtotal, shipping, total, clear } = useCart();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', city: '', notes: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (items.length === 0) {
    return (
      <div className="container empty">
        <h1>Your bag is empty</h1>
        <Link className="btn" to="/shop">Continue shopping</Link>
      </div>
    );
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const order = await createOrder({
        customer: form,
        items: items.map((i) => ({ productId: i.productId, name: i.name, qty: i.qty, size: i.size, color: i.color?.name })),
      });
      clear();
      nav(`/order/${order._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container page">
      <div className="page-head"><h1>Checkout</h1></div>
      <form className="cart-layout" onSubmit={submit}>
        <div className="form">
          <h3>Delivery details</h3>
          <div className="two">
            <label>Full name *<input name="name" value={form.name} onChange={change} required /></label>
            <label>Phone *<input name="phone" value={form.phone} onChange={change} required placeholder="03XX XXXXXXX" /></label>
          </div>
          <label>Email (optional)<input type="email" name="email" value={form.email} onChange={change} /></label>
          <label>Full address *<input name="address" value={form.address} onChange={change} required placeholder="House #, street, area" /></label>
          <label>City *<input name="city" value={form.city} onChange={change} required /></label>
          <label>Order notes<textarea name="notes" rows="3" value={form.notes} onChange={change} /></label>

          <h3>Payment</h3>
          <div className="pay">
            <input type="radio" checked readOnly id="cod" />
            <label htmlFor="cod">Cash on delivery <small>Pay when your order arrives</small></label>
          </div>
        </div>

        <aside className="summary">
          <h3>Your order</h3>
          {items.map((i) => (
            <div className="row sm" key={i.key}>
              <span>{i.name} × {i.qty}<small>{i.color?.name} · {i.size}</small></span>
              <span>{money(i.price * i.qty)}</span>
            </div>
          ))}
          <hr />
          <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="row"><span>Delivery</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
          <div className="row total"><span>Total</span><span>{money(total)}</span></div>
          {error && <p className="error">{error}</p>}
          <button className="btn full" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button>
        </aside>
      </form>
    </div>
  );
}
