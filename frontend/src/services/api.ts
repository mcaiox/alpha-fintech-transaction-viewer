import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  Transaction, 
  CreateTransactionDto, 
  LoginCredentials, 
  AuthResponse,
  User 
} from '../types';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: '/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Add response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/login', credentials);
    return response.data;
  }

  // Transactions
  async getTransactions(): Promise<Transaction[]> {
    const response: AxiosResponse<Transaction[]> = await this.api.get('/transactions');
    return response.data;
  }

  async createTransaction(transaction: CreateTransactionDto): Promise<Transaction> {
    const response: AxiosResponse<Transaction> = await this.api.post('/transactions', transaction);
    return response.data;
  }

  async approveTransaction(id: string): Promise<Transaction> {
    const response: AxiosResponse<Transaction> = await this.api.post(`/transactions/${id}/approve`);
    return response.data;
  }
}

export const apiService = new ApiService(); 