import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

// Message d'erreur lisible pour l'interface
api.interceptors.response.use(
  (res) => res,
  (err) => {
    err.message = err.response
      ? `Erreur serveur (${err.response.status})`
      : 'Serveur injoignable. Lancez « npm run api ».';
    return Promise.reject(err);
  }
);

export default api;
