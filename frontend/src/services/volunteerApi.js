import http from './api';

export const volunteerApi = {
  fetchStats: () => http.get('/volunteer'),
  registerVolunteer: (data) => http.post('/volunteer/register', data)
};
