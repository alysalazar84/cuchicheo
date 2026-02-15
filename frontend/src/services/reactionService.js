import api from './api';

export const reactionService = {
  getByPost: async (postId) => {
    try {
      const response = await api.get(`/reactions/post/${postId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener reacciones:', error);
      throw error;
    }
  },

  addChevere: async (postId) => {
    try {
      const response = await api.post('/reactions/chevere', { post_id: postId });
      return response.data;
    } catch (error) {
      console.error('Error al agregar Chevere:', error);
      throw error;
    }
  },

  addCorreLaVoz: async (postId) => {
    try {
      const response = await api.post('/reactions/corre-la-voz', { post_id: postId });
      return response.data;
    } catch (error) {
      console.error('Error al agregar Corre la voz:', error);
      throw error;
    }
  }
};

export default reactionService;