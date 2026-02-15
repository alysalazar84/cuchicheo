import api from './api';

export const institutionService = {
  getAll: async () => {
    try {
      const response = await api.get('/institutions');
      return response.data;
    } catch (error) {
      console.error('Error al obtener instituciones:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/institutions/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener institución:', error);
      throw error;
    }
  },

  getByType: async (type) => {
    try {
      const response = await api.get(`/institutions/type/${type}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener instituciones por tipo:', error);
      throw error;
    }
  },

  search: async (query) => {
    try {
      const response = await api.get(`/institutions/search/${query}`);
      return response.data;
    } catch (error) {
      console.error('Error al buscar instituciones:', error);
      throw error;
    }
  },

  createProposal: async (data) => {
    try {
      const response = await api.post('/institutions', data);
      return response.data;
    } catch (error) {
      console.error('Error al crear propuesta:', error);
      throw error;
    }
  }
};

export default institutionService;