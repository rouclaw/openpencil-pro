import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseDeptTreeResult<TNode> {
  tree: TNode[] | null
  loading: boolean
  error: Error | null
  refresh: () => Promise<void>
}

export type DeptTreeFetcher<TNode> = () => Promise<TNode[]>

export function useDeptTree<TNode>(
  fetchTree: DeptTreeFetcher<TNode>,
  options?: { enabled?: boolean },
): UseDeptTreeResult<TNode> {
  const enabled = options?.enabled ?? true
  const mountedRef = useRef(true)

  const [tree, setTree] = useState<TNode[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const refresh = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTree()
      if (!mountedRef.current) return
      setTree(data)
    } catch (e) {
      if (!mountedRef.current) return
      setError(e instanceof Error ? e : new Error(String(e)))
    } finally {
      if (mountedRef.current) setLoading(false)
    }
  }, [enabled, fetchTree])

  useEffect(() => {
    mountedRef.current = true
    void refresh()
    return () => {
      mountedRef.current = false
    }
  }, [refresh])

  return { tree, loading, error, refresh }
}

