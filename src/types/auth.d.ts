// src/types/auth.d.ts

export interface ApiResponse<T> {
  message?: string;
  token?: string;
  user?: T;
  data?:T;
}

export interface User {
  name: string;
  email: string;
  phone?: string;
}