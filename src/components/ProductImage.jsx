import { useState } from 'react';
import ProductArt from './ProductArt.jsx';

// Shows the real photo if the product has one, otherwise the illustration.
export default function ProductImage({ product, colorHex, index = 0 }) {
  const [failed, setFailed] = useState(false);
  const src = product.images?.[index];
  const type = product.category === 'Hijabs' ? 'hijab' : 'abaya';
  const hex = colorHex || product.colors?.[0]?.hex || '#1a1a1a';

  if (src && !failed) {
    return <img src={src} alt={product.name} className="photo" loading="lazy" onError={() => setFailed(true)} />;
  }
  return <ProductArt type={type} color={hex} />;
}
