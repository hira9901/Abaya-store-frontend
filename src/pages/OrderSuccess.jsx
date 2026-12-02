import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getOrder } from '../api.js';
import { money } from '../utils.js';

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    getOrder(id).then(setOrder).catch(() => {});
  }, [id]);

  return (
    <div className="container success">
      <div className="tick">✓</div>
      <h1>Thank you for your order!</h1>
      <p>Your order <b>#{id.slice(-6).toUpperCase()}</b> has been placed. We will call you to confirm it shortly.</p>
      {order && (
        <div className="summary center-box">
          {order.items.map((i, k) => (
            <div className="row sm" key={k}>
              <span>{i.name} × {i.qty}<small>{i.color} · {i.size}</small></span>
              <span>{money(i.price * i.qty)}</span>
            </div>
          ))}
          <hr />
          <div className="row"><span>Delivery</span><span>{order.shipping === 0 ? 'Free' : money(order.shipping)}</span></div>
          <div className="row total"><span>Total (pay on delivery)</span><span>{money(order.total)}</span></div>
          <p className="small-note">Delivering to {order.customer.name}, {order.customer.address}, {order.customer.city}</p>
        </div>
      )}
      <Link to="/shop" className="btn">Continue shopping</Link>
    </div>
  );
}
