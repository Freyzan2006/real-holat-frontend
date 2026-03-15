export interface ApiErrorDetails {
  message: string;
  statusCode: number;
}

export interface ApiErrors {
  message: string;
  code: number;
  details: ApiErrorDetails;
}

export interface PaginationMeta {
  limit: number;
  offset: number;
  total: number;
}

export interface ApiResponse<T> {
  data: T;
  meta: Record<string, unknown>;
  errors: ApiErrors | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    pagination: PaginationMeta;
  };
  errors: ApiErrors | null;
}

export interface PaginationParams {
  limit?: number;
  offset?: number;
}
