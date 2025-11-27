import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api', // Adjust the base URL as needed
  headers: {
    'Content-Type': 'application/json',
  },
});

// Citizen requests
export const requestCertificate = (data) => {
  return apiClient.post('/certificates/request', data);
};

export const getCertificateRequests = () => {
  return apiClient.get('/certificates');
};

export const getCertificateById = (id) => {
  return apiClient.get(`/certificates/${id}`);
};

// Staff actions
export const approveCertificate = (id) => {
  return apiClient.put(`/certificates/approve/${id}`);
};

export const declineCertificate = (id) => {
  return apiClient.put(`/certificates/decline/${id}`);
};

// Authentication
export const login = (credentials) => {
  return apiClient.post('/auth/login', credentials);
};

export const register = (userData) => {
  return apiClient.post('/auth/register', userData);
};