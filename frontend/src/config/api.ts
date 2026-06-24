// API Configuration
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  auth: {
    signup: '/api/auth/register',
    login: '/api/auth/login',
  },
  jobs: {
    create: '/api/jobs/create',
    list: '/api/jobs',
    status: '/api/jobs/:id/status',
    start: '/api/jobs/:id/start',
    pause: '/api/jobs/:id/pause',
  },
  data: {
    list: '/api/data',
    search: '/api/data/search',
    exportExcel: '/api/data/export/excel',
    exportCsv: '/api/data/export/csv',
  },
  cleaning: {
    analyze: '/api/cleaning/analyze',
    execute: '/api/cleaning/execute',
  },
};
