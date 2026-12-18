// import axios from 'axios';
// import type { ApiErrorResponse } from '../types';

// export const TOKEN_STORAGE_KEY = 'token';
// export const USER_STORAGE_KEY = 'user';
// export const AUTH_UNAUTHORIZED_EVENT = 'auth:unauthorized';

// export const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem(TOKEN_STORAGE_KEY);
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (axios.isAxiosError(error) && error.response?.status === 401) {
//       localStorage.removeItem(TOKEN_STORAGE_KEY);
//       localStorage.removeItem(USER_STORAGE_KEY);
//       window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));

//       if (window.location.pathname !== '/login') {
//         window.location.href = '/login';
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// export function getApiErrorMessage(
//   error: unknown,
//   fallback = 'Something went wrong. Please try again.'
// ): string {
//   if (axios.isAxiosError<ApiErrorResponse>(error)) {
//     const data = error.response?.data;
//     if (data?.errors && data.errors.length > 0) {
//       return data.errors.map((err) => err.message).join(', ');
//     }
//     if (data?.message) {
//       return data.message;
//     }
//     if (error.message) {
//       return error.message;
//     }
//   } else if (error instanceof Error && error.message) {
//     return error.message;
//   }

//   return fallback;
// // }
// import axios from 'axios';
// import type { ApiErrorResponse } from '../types';

// export const TOKEN_STORAGE_KEY = 'token';
// export const USER_STORAGE_KEY = 'user';
// export const AUTH_UNAUTHORIZED_EVENT = 'auth:unauthorized';

// export const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
// });

// api.interceptors.request.use((config) => {
//   const token =
//     sessionStorage.getItem(TOKEN_STORAGE_KEY) ||
//     localStorage.getItem(TOKEN_STORAGE_KEY);
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (axios.isAxiosError(error) && error.response?.status === 401) {
//       sessionStorage.removeItem(TOKEN_STORAGE_KEY);
//       sessionStorage.removeItem(USER_STORAGE_KEY);
//       localStorage.removeItem(TOKEN_STORAGE_KEY);
//       localStorage.removeItem(USER_STORAGE_KEY);
//       window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));

//       if (window.location.pathname !== '/login') {
//         window.location.href = '/login';
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// export function getApiErrorMessage(
//   error: unknown,
//   fallback = 'Something went wrong. Please try again.'
// ): string {
//   if (axios.isAxiosError<ApiErrorResponse>(error)) {
//     const data = error.response?.data;
//     if (data?.errors && data.errors.length > 0) {
//       return data.errors.map((err) => err.message).join(', ');
//     }
//     if (data?.message) {
//       return data.message;
//     }
//     if (error.message) {
//       return error.message;
//     }
//   } else if (error instanceof Error && error.message) {
//     return error.message;
//   }

//   return fallback;
// }
import axios from 'axios';
import type { ApiErrorResponse } from '../types';

export const TOKEN_STORAGE_KEY = 'token';
export const USER_STORAGE_KEY = 'user';
export const AUTH_UNAUTHORIZED_EVENT = 'auth:unauthorized';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
      window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));

      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export function getApiErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.'
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const data = error.response?.data;
    if (data?.errors && data.errors.length > 0) {
      return data.errors.map((err) => err.message).join(', ');
    }
    if (data?.message) {
      return data.message;
    }
    if (error.message) {
      return error.message;
    }
  } else if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}
