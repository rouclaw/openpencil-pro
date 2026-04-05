import { describe, it, expect } from 'vitest'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { migrateJeecgProject } from './migrate'

describe('migrateJeecgProject', () => {
  it('replaces jeecg tags in .vue files and reports changes', async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'jeecg-migrate-'))
    const filePath = path.join(dir, 'Demo.vue')
    await fs.writeFile(
      filePath,
      `<template>
  <div>
    <j-table :data="list"></j-table>
    <j-modal v-model:visible="open" />
  </div>
</template>
`,
      'utf8',
    )

    const report = await migrateJeecgProject({ rootDir: dir, dryRun: false, extensions: ['.vue'] })
    const next = await fs.readFile(filePath, 'utf8')

    expect(next.includes('<JTable')).toBe(true)
    expect(next.includes('</JTable>')).toBe(true)
    expect(next.includes('<JModal')).toBe(true)
    expect(report.changedFiles).toBe(1)
    expect(report.totalReplacements['j-table']).toBe(1)
    expect(report.totalReplacements['j-modal']).toBe(1)
  })
})

