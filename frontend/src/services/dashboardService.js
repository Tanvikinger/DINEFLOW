import API from './api';

export const getAdminStats = () => API.get('/dashboard/admin');
export const getStaffStats = () => API.get('/dashboard/staff');
