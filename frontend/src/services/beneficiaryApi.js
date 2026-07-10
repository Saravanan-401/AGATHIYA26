import http from './api';

export const beneficiaryApi = {
  fetchStats: () => http.get('/beneficiary')
};
