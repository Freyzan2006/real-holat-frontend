import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import type { SchoolsFilterValues, SchoolsQueryParams } from "../model/types";

const EMPTY_FILTER: SchoolsFilterValues = { region: "", inn: "" };
const DEBOUNCE_MS = 400;

export function useSchoolsFilter() {
  const [values, setValues] = useState<SchoolsFilterValues>(EMPTY_FILTER);
  const [debounced, setDebounced] = useState<SchoolsFilterValues>(EMPTY_FILTER);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => setDebounced(values), DEBOUNCE_MS);
    return () => clearTimeout(timerRef.current as ReturnType<typeof setTimeout>);
  }, [values]);

  const activeCount = useMemo(
    () =>
      Object.values(debounced).filter((v) => v.trim().length > 0).length,
    [debounced],
  );

  const queryParams = useMemo<Pick<SchoolsQueryParams, "region" | "inn">>(() => {
    const params: Pick<SchoolsQueryParams, "region" | "inn"> = {};
    const r = debounced.region.trim();
    const i = debounced.inn.trim();
    if (r) params.region = r;
    if (i) params.inn = i;
    return params;
  }, [debounced]);

  const updateField = useCallback(
    <K extends keyof SchoolsFilterValues>(field: K, value: SchoolsFilterValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const clearAll = useCallback(() => {
    setValues(EMPTY_FILTER);
    setDebounced(EMPTY_FILTER);
  }, []);

  const clearField = useCallback((field: keyof SchoolsFilterValues) => {
    setValues((prev) => ({ ...prev, [field]: "" }));
  }, []);

  return {
    values,
    activeCount,
    queryParams,
    updateField,
    clearField,
    clearAll,
  };
}
