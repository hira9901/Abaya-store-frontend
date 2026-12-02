import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';
import ProductArt from '../components/ProductArt.jsx';

const reviews = [
  { n: 'Ayesha K.', t: 'The Nida is unbelievably soft and the fit is perfect. I get compliments every time I wear it.' },
  { n: 'Maryam S.', t: 'Fast delivery and the packaging felt so premium. The hijab fabric does not slip at all.' },
  { n: 'Hira A.', t: 'Finally an abaya brand that feels modern but still modest. Ordering my second one!' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getProducts({ featured: 'true', limit: 8 }).then(setFeatured).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="eyebrow">Eid Collection 2026</span>
            <h1>
              Modesty, <em>made</em> <br />
              beautifully.
            </h1>
            <p>Flowing abayas and silky hijabs in rich, wearable colours – crafted from premium fabrics for all-day grace.</p>
            <div className="hero-cta">
              <Link to="/shop" className="btn">Shop the collection</Link>
              <Link to="/shop?category=Hijabs" className="btn ghost">Explore hijabs</Link>
            </div>
            <ul className="hero-stats">
              <li><b>12k+</b><span>Happy customers</span></li>
              <li><b>4.9★</b><span>Average rating</span></li>
              <li><b>7 days</b><span>Easy exchange</span></li>
            </ul>
          </div>
          <div className="hero-art">
            <div className="arch arch-a"><ProductArt type="abaya" color="#0f5a4a" /></div>
            <div className="arch arch-b"><ProductArt type="hijab" color="#c9908a" /></div>
            <span className="orb" />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              ✦ Premium Nida ✦ Silk Chiffon ✦ Free Delivery Above Rs 15,000 ✦ Cash on Delivery ✦ Easy Exchange ✦ Premium Nida ✦ Silk Chiffon ✦
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="container section">
        <div className="section-head">
          <span className="eyebrow">Shop by category</span>
          <h2>Find your signature look</h2>
        </div>
        <div className="cats">
          {[
            { to: 'Abayas', color: '#1a1a1a', type: 'abaya', label: 'Abayas', sub: 'Everyday to occasion' },
            { to: 'Hijabs', color: '#8fa38b', type: 'hijab', label: 'Hijabs', sub: 'Jersey, chiffon & more' },
            { to: 'Sets', color: '#4b2a4a', type: 'abaya', label: 'Sets', sub: 'Matching & ready to wear' },
          ].map((c) => (
            <Link key={c.to} to={`/shop?category=${c.to}`} className="cat-tile">
              <ProductArt type={c.type} color={c.color} />
              <div className="cat-label">
                <h3>{c.label}</h3>
                <span>{c.sub} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container section">
        <div className="section-head">
          <span className="eyebrow">Bestsellers</span>
          <h2>Loved by our customers</h2>
        </div>
        {error && <p className="error">Could not load products: {error}</p>}
        {!error && featured.length === 0 && <div className="grid">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton" />)}</div>}
        <div className="grid">{featured.map((p) => <ProductCard key={p._id} product={p} />)}</div>
        <div className="center"><Link to="/shop" className="btn ghost">View all products</Link></div>
      </section>

      {/* PROMISES */}
      <section className="promises">
        <div className="container promise-grid">
          {[
            ['🧵', 'Premium fabrics', 'Nida, crepe & silk chosen for softness and drape.'],
            ['🚚', 'Delivery nationwide', 'Free above Rs 15,000. Cash on delivery available.'],
            ['↺', 'Easy exchange', '7-day size exchange, no questions asked.'],
            ['🎁', 'Gift ready', 'Beautiful packaging for Eid and special days.'],
          ].map(([i, t, d]) => (
            <div key={t} className="promise">
              <span>{i}</span>
              <h4>{t}</h4>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="container section">
        <div className="section-head">
          <span className="eyebrow">Kind words</span>
          <h2>What our customers say</h2>
        </div>
        <div className="reviews">
          {reviews.map((r) => (
            <figure key={r.n} className="review">
              <div className="stars">★★★★★</div>
              <blockquote>“{r.t}”</blockquote>
              <figcaption>— {r.n}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <div className="container">
          <h2>Join the Noor circle</h2>
          <p>Be first to hear about new drops and enjoy 10% off your first order.</p>
          <form onSubmit={(e) => { e.preventDefault(); e.target.reset(); alert('Thank you for subscribing!'); }}>
            <input type="email" required placeholder="Your email address" />
            <button className="btn gold">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
