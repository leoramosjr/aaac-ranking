import { useQuery } from '@tanstack/react-query'

import { getCourses } from '#/core/api/endpoints'

export function useCourses() {
  return useQuery({
    queryKey: ['courses'],
    queryFn: getCourses,
    staleTime: 5 * 60_000,
  })
}
