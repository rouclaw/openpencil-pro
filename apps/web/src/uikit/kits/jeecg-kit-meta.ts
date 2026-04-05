import type { ComponentCategory } from '@/types/uikit'

export const JEECG_KIT_META: Record<string, { category: ComponentCategory; tags: string[] }> = {
  'jeecg-btn-primary': { category: 'buttons', tags: ['button', 'primary', 'action', 'submit'] },
  'jeecg-input-text': { category: 'inputs', tags: ['input', 'text', 'form', 'field'] },
  'jeecg-select': { category: 'inputs', tags: ['select', 'dropdown', 'form', 'field'] },
  'jeecg-dict-tag': { category: 'feedback', tags: ['tag', 'badge', 'dict', 'status'] },
  'jeecg-upload-dragger': { category: 'inputs', tags: ['upload', 'file', 'dragger', 'attachment'] },
  'jeecg-search-form': { category: 'inputs', tags: ['search', 'query', 'filter', 'form'] },
  'jeecg-modal': { category: 'cards', tags: ['modal', 'dialog', 'popup', 'confirm'] },
  'jeecg-table': { category: 'data-display', tags: ['table', 'list', 'crud', 'data'] },
} as const

