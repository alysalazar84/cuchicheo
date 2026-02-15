import api from './api';

export const shareService = {
  getByPost: async (postId) => {
    try {
      const response = await api.get(`/shares/post/${postId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener compartidos:', error);
      throw error;
    }
  },

  create: async (postId, platform, shareUrl = null) => {
    try {
      const response = await api.post('/shares', { 
        post_id: postId, 
        platform, 
        share_url: shareUrl 
      });
      return response.data;
    } catch (error) {
      console.error('Error al crear compartido:', error);
      throw error;
    }
  },

  getStats: async (postId) => {
    try {
      const response = await api.get(`/shares/stats/${postId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener estadísticas:', error);
      throw error;
    }
  }
};

export default shareService;