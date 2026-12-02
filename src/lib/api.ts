import 'server-only';

import axios from 'axios';

// Only the Next.js server talks to the API (BFF): a Client Component that
// imports this module fails the build instead of leaking API_URL.
const baseURL = process.env.API_URL;

if (!baseURL) {
  throw new Error('API_URL is not set. Copy .env.example to .env.local.');
}

export const api = axios.create({
  baseURL,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

// Response envelopes of the NestJS API.
export interface ApiSuccess<T> {
  data: T;
}

export interface ApiErrorDetail {
  field: string;
  message: string;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: ApiErrorDetail[];
  };
}
