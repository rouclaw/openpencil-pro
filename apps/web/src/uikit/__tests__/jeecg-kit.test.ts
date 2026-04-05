import { describe, it, expect } from 'vitest'
import { JEECG_KIT_DOCUMENT } from '../kits/jeecg-kit'
import { JEECG_KIT_META } from '../kits/jeecg-kit-meta'
import { extractComponentsFromDocument } from '../kit-utils'

describe('jeecg kit', () => {
  it('extracts reusable components with meta overrides', () => {
    const comps = extractComponentsFromDocument(JEECG_KIT_DOCUMENT, JEECG_KIT_META)
    const ids = new Set(comps.map((c) => c.id))

    expect(ids.has('jeecg-table')).toBe(true)
    expect(ids.has('jeecg-modal')).toBe(true)
    expect(ids.has('jeecg-upload-dragger')).toBe(true)
    expect(ids.has('jeecg-search-form')).toBe(true)

    const table = comps.find((c) => c.id === 'jeecg-table')
    expect(table?.category).toBe('data-display')
    expect(table?.tags).toContain('crud')
  })
})

