import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

export interface DictOption<TValue extends string | number = string> {
  label: string
  value: TValue
  disabled?: boolean
  raw?: unknown
}

export interface UseDictResult<TValue extends string | number = string> {
  options: DictOption<TValue>[]
  loading: boolean
  error: Error | null
  reload: () => Promise<void>
}

export type DictFetcher<TValue extends string | number = string> = (
  dictCode: string,
) => Promise<Array<DictOption<TValue>>>

type DictCacheEntry = { ts: number; data: DictOption[] }
type DictCache = Map<string, DictCacheEntry>

const cache: DictCache = new Map()

export function createDictLoader<TValue extends string | number = string>(
  fetcher: DictFetcher<TValue>,
  options?: { cacheMs?: number; cache?: DictCache },
): { load: (dictCode: string) => Promise<DictOption<TValue>[]>; clear: () => void } {
  const cacheMs = options?.cacheMs ?? 5 * 60_000
  const store = options?.cache ?? cache
  return {
    load: async (dictCode: string) => {
      const cacheKey = `dict:${dictCode}`
      const cached = store.get(cacheKey)
      if (cached && Date.now() - cached.ts <= cacheMs) {
        return cached.data as DictOption<TValue>[]
      }
      const data = await fetcher(dictCode)
      store.set(cacheKey, { ts: Date.now(), data: data as DictOption[] })
      return data
    },
    clear: () => {
      store.clear()
    },
  }
}

export function useDict<TValue extends string | number = string>(
  dictCode: string,
  fetcher: DictFetcher<TValue>,
  options?: { cacheMs?: number; enabled?: boolean },
): UseDictResult<TValue> {
  const enabled = options?.enabled ?? true
  const cacheMs = options?.cacheMs ?? 5 * 60_000

  const mountedRef = useRef(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [items, setItems] = useState<DictOption<TValue>[]>([])

  const loader = useMemo(() => createDictLoader(fetcher, { cacheMs, cache }), [cacheMs, fetcher])

  const load = useCallback(async () => {
    if (!enabled || !dictCode) return

    setLoading(true)
    setError(null)
    try {
      const data = await loader.load(dictCode)
      if (!mountedRef.current) return
      setItems(data)
    } catch (e) {
      if (!mountedRef.current) return
      setError(e instanceof Error ? e : new Error(String(e)))
    } finally {
      if (mountedRef.current) setLoading(false)
    }
  }, [dictCode, enabled, loader])

  useEffect(() => {
    mountedRef.current = true
    void load()
    return () => {
      mountedRef.current = false
    }
  }, [load])

  return { options: items, loading, error, reload: load }
}

export function __clearDictCache(): void {
  cache.clear()
}
