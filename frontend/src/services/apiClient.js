import axios from 'axios';

// The API base URL lives only here. Change it in .env (VITE_API_URL).
const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

function toReadableMessage(error) {
  if (!error.response) {
    return 'No se pudo conectar con el servidor. Verifica que Django esté corriendo.';
  }
  const { data, status } = error.response;
  if (data?.detail) return data.detail;
  if (data && typeof data === 'object') {
    return Object.entries(data)
      .map(([field, messages]) => `${field}: ${[].concat(messages).join(' ')}`)
      .join(' | ');
  }
  return `Error ${status} al comunicarse con el servidor.`;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const readable = new Error(toReadableMessage(error));
    readable.status = error.response?.status;
    readable.fields = error.response?.data;
    return Promise.reject(readable);
  },
);

export default apiClient;
