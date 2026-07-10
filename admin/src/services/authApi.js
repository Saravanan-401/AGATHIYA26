import http from './api';

export const authApi = {
  login: (username, password) => http.post('/auth/admin/login', { username, password })
};
