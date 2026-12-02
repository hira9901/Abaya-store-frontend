import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { FREE_SHIPPING_ABOVE, money } from '../utils.js';

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const nav = useNavigate();

  const search = (e) => {
    e.preventDefault();
    if (q.trim()) nav(`/shop?search=${encodeURIComponent(q.trim())}`);
    setQ('');
    setOpen(false);
  };

  return (
    <header className="header">
      <div className="announce">Free delivery on orders above {money(FREE_SHIPPING_ABOVE)} · Cash on delivery across Pakistan</div>
      <div className="container nav">
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span /><span />
        </button>

        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          Maison <em>Noor</em>
        </Link>

        <nav className={`links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <NavLink to="/shop" end>All</NavLink>
          <NavLink to="/shop?category=Abayas">Abayas</NavLink>
          <NavLink to="/shop?category=Hijabs">Hijabs</NavLink>
          <NavLink to="/shop?category=Sets">Sets</NavLink>
        </nav>

        <div className="nav-right">
          <form onSubmit={search} className="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" aria-label="Search" />
          </form>
          <Link to="/cart" className="bag" aria-label="Shopping bag">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && <span className="count">{count}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
