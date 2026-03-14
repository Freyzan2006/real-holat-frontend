import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,              // повторить запрос 1 раз при ошибке
      staleTime: 1000 * 60,  // данные свежие 1 минуту
      refetchOnWindowFocus: false,
    },
  },
})