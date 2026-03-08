import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const getWallets = () => api.get('/wallets');
export const addWallet = (address, label, blockchain) =>
  api.post('/wallets', { address, label, blockchain });
export const deleteWallet = (id) => api.delete(`/wallets/${id}`);
export const updateWallet = (id, label) => api.put(`/wallets/${id}`, { label });
export const getWalletBalance = (id) => api.get(`/wallets/${id}/balance`);
export const getWalletTransactions = (id) => api.get(`/wallets/${id}/transactions`);
export const getPortfolio = () => api.get('/portfolio');

export default api;