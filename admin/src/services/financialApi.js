import http from './api';

export const financialApi = {
  fetchStats: () => http.get('/financial'),
  saveStats: (data) => http.post('/financial', data)
};
