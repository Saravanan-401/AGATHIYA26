import http from './api';

export const beneficiaryApi = {
  fetchStats: () => http.get('/beneficiary'),
  saveStats: (data) => http.post('/beneficiary', data)
};
