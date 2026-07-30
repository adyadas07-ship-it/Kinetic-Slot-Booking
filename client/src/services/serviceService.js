import api from './api';

export const serviceService = {
  getServices: async (category = '', search = '') => {
    const response = await api.get('/services', {
      params: { category, search },
    });
    return response.data;
  },
  getServiceById: async (id) => {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },
};
