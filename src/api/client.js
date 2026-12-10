import axios from 'axios';

// ბექის მისამართი: შეიძლება შეიცვალოს .env ფაილში VITE_API_URL ცვლადით
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 8000
});
