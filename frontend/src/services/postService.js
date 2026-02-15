import api from './api';

export const postService = {
  getAll: async (page = 1, limit = 20) => {
    try {
      const response = await api.get('/posts', { params: { page, limit } });
      return response.data;
    } catch (error) {
      console.error('Error al obtener publicaciones:', error);
      throw error;
    }
  },

  getByInstitution: async (institutionId, page = 1, limit = 20) => {
    try {
      const response = await api.get(`/posts/institution/${institutionId}`, { 
        params: { page, limit } 
      });
      return response.data;
    } catch (error) {
      console.error('Error al obtener publicaciones por institución:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/posts/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener publicación:', error);
      throw error;
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/posts', data);
      return response.data;
    } catch (error) {
      console.error('Error al crear publicación:', error);
      throw error;
    }
  },

  report: async (id, reason, description) => {
    try {
      const response = await api.post(`/posts/${id}/report`, { reason, description });
      return response.data;
    } catch (error) {
      console.error('Error al reportar publicación:', error);
      throw error;
    }
  }
};

export default postService;