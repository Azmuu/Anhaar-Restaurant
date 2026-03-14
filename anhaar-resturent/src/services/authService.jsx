import api from './api';

export async function login(email, password) {
  const { user, token } = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem('token', token);
  return user;
}

export async function register(name, email, password, role) {
  const { user, token } = await api('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, role }),
  });
  localStorage.setItem('token', token);
  return user;
}

export async function getMe() {
  return api('/auth/me');
}

export function logout() {
  localStorage.removeItem('token');
}
