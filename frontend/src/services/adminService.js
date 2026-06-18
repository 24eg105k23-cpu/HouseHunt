import api from './api';

export const getDashboardStats = async () => {
  const response = await api.get('/admin/stats');
  return response.data;
};

export const getAllProperties = async () => {
  const response = await api.get('/admin/properties');
  return response.data;
};

export const approveProperty = async (id) => {
  const response = await api.patch(`/admin/properties/${id}/approve`);
  return response.data;
};

export const rejectProperty = async (id) => {
  const response = await api.patch(`/admin/properties/${id}/reject`);
  return response.data;
};

export const getAllUsers = async () => {
  const response = await api.get('/admin/users');
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(`/admin/users/${id}`);
  return response.data;
};
