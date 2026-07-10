import http from './api';

export const volunteerApi = {
  fetchStats: () => http.get('/volunteer'),
  saveStats: (data) => http.post('/volunteer', data),
  fetchList: () => http.get('/volunteer/list')
};
