import type { ApiResponse, PaginationMeta } from '../types/index.js';

export function success<T>(data: T, meta?: PaginationMeta): ApiResponse<T> {
  const response: ApiResponse<T> = { success: true, data };
  if (meta !== undefined) {
    response.meta = meta;
  }
  return response;
}

export function error(
  message: string,
  details?: unknown,
): { success: false; message: string; details?: unknown } {
  const response: { success: false; message: string; details?: unknown } = {
    success: false,
    message,
  };
  if (details !== undefined) {
    response.details = details;
  }
  return response;
}
