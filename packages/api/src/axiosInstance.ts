// import { refreshToken } from '@/apis/auth/refreshToken';
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';

// export const baseUrl = process.env.BACKEND_HOST_URL;
export const baseUrl = 'https://dts-api.trendsapio.com/api';

// Helper function to get Axios configuration
export const getAxiosConfig = (): AxiosRequestConfig => {
  const config: AxiosRequestConfig = {};

  return config;
};

// Define the structure for error responses
export interface ErrorResponse {
  status: number;
  error: string;
  message: string;
  details?: any;
}

// Default unauthorized error response
export const UnAuthorizedError: ErrorResponse = {
  status: 401,
  message: 'Unauthorized access. Please log in again.',
  error: 'UnauthorizedError',
};

// Create an Axios instance with default configuration
const AxiosInstance = axios.create({
  baseURL: baseUrl,
  timeout: 10000,
});

// Request interceptor to add default headers or manipulate requests
AxiosInstance.interceptors.request.use(
  (req) => {
    const token = Cookies.get('access_token');

    if (token) {
      req.headers['Authorization'] = `Bearer ${token}`;
    }

    return req;
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  },
);
// Response interceptor to handle errors globally
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

AxiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const originalRequest = error.config;

    // If API key header error, don't try to refresh
    if (error?.response?.data?.error === 'API Key header is missing') {
      return Promise.reject(error);
    }

    // For 401 errors (unauthorized)
    if (error?.response?.status === 401) {
      // If refreshToken is already in progress, queue the request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token: unknown) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return AxiosInstance.request(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      // Mark that we're retrying this request
      originalRequest._retry = true;
      isRefreshing = true;

      return new Promise(async (resolve, reject) => {
        try {
          // const refreshedData = await refreshToken();
          // const accessToken = refreshedData.access_token;

          // Update tokens in cookies or any storage
          // Cookies.set('access_token', accessToken);
          // Cookies.set('refresh_token', refreshedData.refresh_token);

          // Optionally update default Authorization header for future requests
          // AxiosInstance.defaults.headers.common[
          // 	'Authorization'
          // ] = `Bearer ${accessToken}`;

          // processQueue(null, accessToken);

          // originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          // setTimeout(() => {
          //   window?.location?.reload();
          // }, 10000);

          resolve(AxiosInstance.request(originalRequest));
        } catch (refreshError) {
          processQueue(refreshError, null);
          reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      });
    }

    // For 403 errors or other cases, you might have additional logic
    if (error?.response?.status === 403) {
      console.log('Here in 403');
    }

    const responseError: ErrorResponse = {
      status: error?.response?.status || 500,
      message: error?.message || 'An unexpected error occurred.',
      error: error?.name || 'ApiError',
      details: error?.response?.data,
    };
    console.error('API Error:', responseError);
    return Promise.reject(responseError);
  },
);

export default AxiosInstance;
