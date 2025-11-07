import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const blockchainAPI = {
  // Transaction endpoints
  createTransaction: (data) => api.post('/transaction', data),
  getAllTransactions: () => api.get('/transactions'),
  getPendingTransactions: () => api.get('/transactions/pending'),
  
  // Block endpoints
  mineBlock: () => api.post('/block/mine'),
  getAllBlocks: () => api.get('/blocks'),
  getBlock: (id) => api.get(`/blocks/${id}`),
  
  // Blockchain validation
  validateChain: () => api.get('/blockchain/validate'),
};

export default blockchainAPI;