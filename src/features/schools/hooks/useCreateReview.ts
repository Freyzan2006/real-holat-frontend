import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createReview } from "../api/schools";
import type { CreateReviewPayload } from "../model/types";

export function useCreateReview(schoolId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateReviewPayload) =>
      createReview(schoolId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["school-reviews", schoolId],
      });
    },
  });
}
