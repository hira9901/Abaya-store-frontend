import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <div className="logo light">Maison <em>Noor</em></div>
          <p>Modest luxury for the woman who values grace, comfort and craftsmanship. Designed with love, delivered to your door.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop?category=Abayas">Abayas</Link>
          <Link to="/shop?category=Hijabs">Hijabs</Link>
          <Link to="/shop?category=Sets">Sets</Link>
        </div>
        <div>
          <h4>Help</h4>
          <span>Delivery in 3–5 working days</span>
          <span>Easy 7-day exchange</span>
          <span>Cash on delivery</span>
        </div>
        <div>
          <h4>Contact</h4>
          <span>hello@maisonnoor.com</span>
          <span>+92 300 0000000</span>
          <span>Karachi, Pakistan</span>
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} Maison Noor. All rights reserved.</div>
    </footer>
  );
}
