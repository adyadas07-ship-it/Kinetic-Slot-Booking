import api from './api';

export const slotService = {
  getSlots: async (date = '', serviceId = '') => {
    const response = await api.get('/slots', {
      params: { date, serviceId },
    });
    return response.data;
  },
  generateSlots: async () => {
    const response = await api.post('/slots/generate');
    return response.data;
  },
};
