import { describe, it, expect, vi } from 'vitest'
import { createDictLoader, type DictOption } from './use-dict'

describe('createDictLoader', () => {
  it('caches by dictCode within cacheMs', async () => {
    const store = new Map<string, { ts: number; data: DictOption[] }>()
    const fetcher = vi.fn(async (code: string) => [{ label: code, value: '1' }])
    const now = vi.spyOn(Date, 'now')
    now.mockReturnValue(1000)

    const loader = createDictLoader(fetcher, { cacheMs: 5000, cache: store })

    const a1 = await loader.load('status')
    expect(a1[0]?.label).toBe('status')
    expect(fetcher).toHaveBeenCalledTimes(1)

    now.mockReturnValue(2000)
    const a2 = await loader.load('status')
    expect(a2[0]?.label).toBe('status')
    expect(fetcher).toHaveBeenCalledTimes(1)

    now.mockReturnValue(8000)
    const a3 = await loader.load('status')
    expect(a3[0]?.label).toBe('status')
    expect(fetcher).toHaveBeenCalledTimes(2)

    now.mockRestore()
  })
})

