import { useQuery } from "@tanstack/react-query";
import { fetchSchools } from "../api/schools";

export const useSchools = () => {
  return useQuery({
    queryKey: ["schools"],
    queryFn: fetchSchools,
    staleTime: 1000 * 60 * 5, // кэш 5 минут
  });
};
