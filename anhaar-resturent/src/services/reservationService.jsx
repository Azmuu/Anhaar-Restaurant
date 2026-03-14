import api from './api';

export async function getReservations(params = {}) {
  const sp = new URLSearchParams(params).toString();
  return api(`/reservations${sp ? `?${sp}` : ''}`);
}

export async function createReservation(payload) {
  return api('/reservations', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateReservation(id, payload) {
  return api(`/reservations/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
}
