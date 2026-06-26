import api from './api';

export const commentService = {
  getByBlog: (blogId) => api.get(`/blogs/${blogId}/comments`),
  create: (blogId, data) => api.post(`/blogs/${blogId}/comments`, data),
  update: (id, data) => api.put(`/comments/${id}`, data),
  delete: (id) => api.delete(`/comments/${id}`),
};

export default commentService;
