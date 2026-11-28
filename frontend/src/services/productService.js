import apiClient from './apiClient';

const RESOURCE = '/products/';

// Products may carry an image file, so the body is sent as multipart form data.
function buildFormData(product) {
  const formData = new FormData();
  Object.entries(product).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (key === 'image' && !(value instanceof File)) return;
    formData.append(key, value);
  });
  return formData;
}

const productService = {
  async list(filters = {}) {
    const params = {};
    if (filters.category) params.category = filters.category;
    const { data } = await apiClient.get(RESOURCE, { params });
    return data;
  },

  async get(id) {
    const { data } = await apiClient.get(`${RESOURCE}${id}/`);
    return data;
  },

  async create(product) {
    const { data } = await apiClient.post(RESOURCE, buildFormData(product));
    return data;
  },

  async update(id, product) {
    const { data } = await apiClient.patch(`${RESOURCE}${id}/`, buildFormData(product));
    return data;
  },

  async remove(id) {
    await apiClient.delete(`${RESOURCE}${id}/`);
  },
};

export default productService;
