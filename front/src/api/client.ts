import axios from 'axios';

// 공유 axios 인스턴스: /api 프록시를 기본 경로로 사용하고 쿠키 포함
const api = axios.create({
  baseURL: '/api',
  withCredentials: true
});

let unauthorizedHandler: (() => void) | null = null;
export const setUnauthorizedHandler = (fn: () => void) => {
  unauthorizedHandler = fn;
};

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && unauthorizedHandler) {
      unauthorizedHandler();
    }
    return Promise.reject(error);
  }
);

export default api;
