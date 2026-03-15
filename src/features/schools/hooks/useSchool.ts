import { useQuery } from "@tanstack/react-query";
import { fetchSchoolById } from "../api/schools";

export function useSchool(id: number) {
  return useQuery({
    queryKey: ["school", id],
    queryFn: () => fetchSchoolById(id),
    enabled: !!id,
  });
}
