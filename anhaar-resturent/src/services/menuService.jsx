import api from './api';

export async function getCategories() {
  return api('/menu/categories');
}

export async function getMenuItems(params = {}) {
  const sp = new URLSearchParams(params).toString();
  return api(`/menu/items${sp ? `?${sp}` : ''}`);
}

export async function getMenuItemById(id) {
  return api(`/menu/items/${id}`);
}
