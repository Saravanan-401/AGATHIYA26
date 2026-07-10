import http from './api';

export const contentApi = {
  fetchContent: () => http.get('/content')
};
