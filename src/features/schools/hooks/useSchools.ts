import { useQuery } from "@tanstack/react-query";
import { fetchSchools } from "../api/schools";
import type { SchoolsQueryParams } from "../model/types";

export function useSchools(params: SchoolsQueryParams = {}) {
  return useQuery({
    queryKey: ["schools", params],
    queryFn: () => fetchSchools(params),
    staleTime: 1000 * 60 * 5,
  });
}
