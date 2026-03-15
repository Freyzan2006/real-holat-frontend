import { api } from "@/shared/api/axios";
import type { ApiResponse, PaginatedResponse } from "@/shared/types/api";
import type {
  School,
  SchoolsQueryParams,
  Review,
  ReviewsQueryParams,
  CreateReviewPayload,
} from "../model/types";

export async function fetchSchools(
  params: SchoolsQueryParams = {},
): Promise<PaginatedResponse<School>> {
  const { data } = await api.get<PaginatedResponse<School>>("/schools", {
    params,
  });
  return data;
}

export async function fetchSchoolById(id: number): Promise<School> {
  const { data } = await api.get<ApiResponse<School>>(`/schools/${id}`);
  return data.data;
}

export async function fetchSchoolReviews(
  schoolId: number,
  params: ReviewsQueryParams = {},
): Promise<PaginatedResponse<Review>> {
  const { data } = await api.get<PaginatedResponse<Review>>(
    `/schools/${schoolId}/reviews`,
    { params },
  );
  return data;
}

export async function fetchReviewById(
  schoolId: number,
  reviewId: number,
): Promise<Review> {
  const { data } = await api.get<ApiResponse<Review>>(
    `/schools/${schoolId}/reviews/${reviewId}`,
  );
  return data.data;
}

export async function createReview(
  schoolId: number,
  payload: CreateReviewPayload,
): Promise<Review> {
  const formData = new FormData();
  formData.append("comment", payload.comment);
  formData.append("satisfied", String(payload.satisfied));

  if (payload.photos) {
    for (const photo of payload.photos) {
      formData.append("photos", photo);
    }
  }

  const { data } = await api.post<ApiResponse<Review>>(
    `/schools/${schoolId}/reviews`,
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
    },
  );
  return data.data;
}
