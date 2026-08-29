import { UserModel } from './models';

export interface ApiResponseMeta {
  timestamp: string;
  source?: string;
  isDemoData?: boolean;
  dataFreshness?: string;
  requestId?: string;
}

export interface ApiErrorPayload {
  code: string;
  message: string;
  details?: any;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiErrorPayload;
  meta?: ApiResponseMeta;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
}

export interface AuthResponseData {
  user: UserModel;
  tokens: AuthTokens;
}
