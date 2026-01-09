import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/register', data),
  login: (data) => api.post('/login', data),
  logout: () => api.post('/logout'),
  getUser: () => api.get('/user'),
};

// Job Seeker API
export const jobSeekerAPI = {
  uploadCV: (formData) => api.post('/jobseeker/cv/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getRecommendedJobs: () => api.get('/jobseeker/jobs/recommended'),
  applyForJob: (jobId) => api.post(`/jobseeker/jobs/${jobId}/apply`),
  getApplications: () => api.get('/jobseeker/applications'),
};

// Employer API
export const employerAPI = {
  updateCompanyProfile: (data) => api.post('/employer/company/profile', data),
  getJobs: () => api.get('/employer/jobs'),
  createJob: (data) => api.post('/employer/jobs', data),
  updateJob: (id, data) => api.put(`/employer/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/employer/jobs/${id}`),
  getApplicants: (jobId) => api.get(`/employer/jobs/${jobId}/applicants`),
};

// Admin API
export const adminAPI = {
  getUsers: (params) => api.get('/admin/users', { params }),
  approveEmployer: (id) => api.put(`/admin/users/${id}/approve`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getJobs: (params) => api.get('/admin/jobs', { params }),
  deleteJob: (id) => api.delete(`/admin/jobs/${id}`),
  getStatistics: () => api.get('/admin/statistics'),
};

export default api;