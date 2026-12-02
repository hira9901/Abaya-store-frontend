export const money = (n) => `Rs ${Number(n || 0).toLocaleString('en-PK')}`;
export const FREE_SHIPPING_ABOVE = 15000;
export const SHIPPING_FEE = 250;
export const shippingFor = (subtotal) => (subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE);

// colour helpers used by the illustrations
const toRgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
export const mix = (a, b, t) => {
  const A = toRgb(a), B = toRgb(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
export const darken = (hex, t) => mix(hex, '#000000', t);
export const lighten = (hex, t) => mix(hex, '#ffffff', t);
