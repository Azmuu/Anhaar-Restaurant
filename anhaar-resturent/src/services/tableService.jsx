import api from './api';

export async function getTables() {
  return api('/tables');
}

export async function getTableById(id) {
  return api(`/tables/${id}`);
}
