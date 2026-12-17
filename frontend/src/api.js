const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function getPlants(filters = {}) {
  const params = new URLSearchParams();
  for (const key in filters) {
    if (filters[key]) params.append(key, filters[key]); // skip empty filters
  }
  const res = await fetch(`${API}/plants?${params}`);
  if (!res.ok) throw new Error('Could not load plants');
  return res.json();
}

export async function getPlant(id) {
  const res = await fetch(`${API}/plants/${id}`);
  if (!res.ok) throw new Error('Plant not found');
  return res.json();
}

export async function placeOrder(orderData) {
  const res = await fetch(`${API}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}