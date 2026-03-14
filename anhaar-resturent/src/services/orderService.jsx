import api from './api';

export async function createOrder(payload) {
  return api('/orders', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getOrders(params = {}) {
  const sp = new URLSearchParams(params).toString();
  return api(`/orders${sp ? `?${sp}` : ''}`);
}

export async function getOrderById(id) {
  return api(`/orders/${id}`);
}

export async function updateOrderStatus(id, status, paymentMethod) {
  return api(`/orders/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, paymentMethod }),
  });
}
