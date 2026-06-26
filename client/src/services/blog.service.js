import api from './api';

export const blogService = {
  getAll: (params) => api.get('/blogs', { params }),
  getFeatured: () => api.get('/blogs/featured'),
  getCategories: () => api.get('/blogs/categories'),
  getOne: (id) => api.get(`/blogs/${id}`),
  getUserBlogs: (userId, params) => api.get(`/blogs/user/${userId}`, { params }),
  create: (data) => api.post('/blogs', data),
  update: (id, data) => api.put(`/blogs/${id}`, data),
  delete: (id) => api.delete(`/blogs/${id}`),
  toggleLike: (id) => api.post(`/blogs/${id}/like`),
  toggleBookmark: (id) => api.post(`/blogs/${id}/bookmark`),
  incrementView: (id) => api.post(`/blogs/${id}/view`),
};

export default blogService;
