export interface ApiErrorDetails {
  message: string;
  statusCode: number;
}

export interface ApiErrors {
  message: string;
  code: number;
  details: ApiErrorDetails;
}

export interface ApiResponse<T> {
  data: T;
  meta: Record<string, unknown>;
  errors: ApiErrors | null;
}
