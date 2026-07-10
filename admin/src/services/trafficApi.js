import http from './api';

export const trafficApi = {
  fetchStats: () => http.get('/traffic'),
  saveStats: (data) => http.post('/traffic', data)
};
