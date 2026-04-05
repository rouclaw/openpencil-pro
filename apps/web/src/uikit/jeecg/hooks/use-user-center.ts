import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseUserCenterResult<TUser> {
  user: TUser | null
  loading: boolean
  error: Error | null
  refresh: () => Promise<void>
}

export type UserFetcher<TUser> = () => Promise<TUser>

export function useUserCenter<TUser>(
  fetchUser: UserFetcher<TUser>,
  options?: { enabled?: boolean },
): UseUserCenterResult<TUser> {
  const enabled = options?.enabled ?? true
  const mountedRef = useRef(true)

  const [user, setUser] = useState<TUser | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const refresh = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    setError(null)
    try {
      const data = await fetchUser()
      if (!mountedRef.current) return
      setUser(data)
    } catch (e) {
      if (!mountedRef.current) return
      setError(e instanceof Error ? e : new Error(String(e)))
    } finally {
      if (mountedRef.current) setLoading(false)
    }
  }, [enabled, fetchUser])

  useEffect(() => {
    mountedRef.current = true
    void refresh()
    return () => {
      mountedRef.current = false
    }
  }, [refresh])

  return { user, loading, error, refresh }
}

