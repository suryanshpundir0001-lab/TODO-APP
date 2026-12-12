import api from './api';

export const taskService = {
  async getTasks(params = {}) {
    // Strip empty query params so URLs stay clean
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== undefined && value !== null)
    );
    const { data } = await api.get('/tasks', { params: cleanParams });
    return data.data;
  },

  async getStats() {
    const { data } = await api.get('/tasks/stats');
    return data.data;
  },

  async createTask(payload) {
    const { data } = await api.post('/tasks', payload);
    return data.data;
  },

  async updateTask(id, payload) {
    const { data } = await api.patch(`/tasks/${id}`, payload);
    return data.data;
  },

  async toggleTask(id) {
    const { data } = await api.patch(`/tasks/${id}/toggle`);
    return data.data;
  },

  async deleteTask(id) {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  },
};
