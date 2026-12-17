// Backend bilan ishlash: axios, tokenni saqlash va xato matnini olish.
// Token har so'rovga qo'shiladi, 401 kelsa foydalanuvchi /login ga qaytariladi.
import axios from "axios";

const TOKEN_KEY = 'token';

export const api = axios.create({baseURL: import.meta.env.VITE_API_URL});

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
}

export function saveToken(token: string, remember: boolean) {
  if (remember) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    sessionStorage.setItem(TOKEN_KEY, token);
  }
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401 && getToken()) {
      removeToken();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

interface ErrorResponse {
  message: string | string[];
}

export function getErrorText(error: unknown) {
  if (axios.isAxiosError<ErrorResponse>(error) && error.response?.status === 403) {
    return "Ruxsat yo'q";
  }
  if (axios.isAxiosError<ErrorResponse>(error) && error.response) {
    const message = error.response.data.message;
    return Array.isArray(message) ? message.join(', ') : message;
  }
  if (error instanceof Error && !axios.isAxiosError(error)) {
    return error.message;
  }
  return "Serverga ulanib bo'lmadi";
}
