import { useQuery } from "@tanstack/react-query";
import { fetchSchoolReviews } from "../api/schools";
import type { ReviewsQueryParams } from "../model/types";

export function useSchoolReviews(
  schoolId: number,
  params: ReviewsQueryParams = {},
) {
  return useQuery({
    queryKey: ["school-reviews", schoolId, params],
    queryFn: () => fetchSchoolReviews(schoolId, params),
    enabled: !!schoolId,
  });
}
