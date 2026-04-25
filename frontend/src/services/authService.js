import API from './api';

const STORAGE_KEY = 'dineflow_user';

export const login = async (email, password) => {
  const { data } = await API.post('/auth/login', { email, password });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
};

export const register = async (name, email, password, role) => {
  const { data } = await API.post('/auth/register', { name, email, password, role });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
};

export const logout = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(STORAGE_KEY);
  return user ? JSON.parse(user) : null;
};

export const getToken = () => {
  const user = getCurrentUser();
  return user?.token || null;
};
