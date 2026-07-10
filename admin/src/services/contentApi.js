import http from './api';

export const contentApi = {
  fetchContent: () => http.get('/content'),
  saveContent: (data) => http.post('/content', data)
};
