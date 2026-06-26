import api from './api';

export const userService = {
  getAll: () => api.get('/users'),
  getOne: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
  getBookmarks: (id) => api.get(`/users/${id}/bookmarks`),
  getAdminStats: () => api.get('/users/admin/stats'),
};

export default userService;
