const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const getProducts = (params = {}) => {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString();
  return request(`/products${qs ? `?${qs}` : ''}`);
};
export const getProduct = (slug) => request(`/products/${slug}`);
export const createOrder = (body) => request('/orders', { method: 'POST', body: JSON.stringify(body) });
export const getOrder = (id) => request(`/orders/${id}`);
