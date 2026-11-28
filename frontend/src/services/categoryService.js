import apiClient from './apiClient';

const RESOURCE = '/categories/';

const categoryService = {
  async list() {
    const { data } = await apiClient.get(RESOURCE);
    return data;
  },

  async get(id) {
    const { data } = await apiClient.get(`${RESOURCE}${id}/`);
    return data;
  },

  async create(category) {
    const { data } = await apiClient.post(RESOURCE, category);
    return data;
  },

  async update(id, category) {
    const { data } = await apiClient.patch(`${RESOURCE}${id}/`, category);
    return data;
  },

  async remove(id) {
    await apiClient.delete(`${RESOURCE}${id}/`);
  },
};

export default categoryService;
