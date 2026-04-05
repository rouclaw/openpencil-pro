import { promises as fs } from 'node:fs'
import path from 'node:path'

export type JeecgComponentRenameMap = Record<string, string>

export interface JeecgMigrationOptions {
  rootDir: string
  dryRun?: boolean
  extensions?: string[]
  renameMap?: JeecgComponentRenameMap
}

export interface JeecgMigrationFileResult {
  filePath: string
  changed: boolean
  replacements: Record<string, number>
}

export interface JeecgMigrationReport {
  rootDir: string
  dryRun: boolean
  scannedFiles: number
  changedFiles: number
  totalReplacements: Record<string, number>
  files: JeecgMigrationFileResult[]
}

const DEFAULT_RENAME_MAP: JeecgComponentRenameMap = {
  'j-table': 'JTable',
  'j-modal': 'JModal',
  'j-upload': 'JUpload',
  'j-select': 'JSelect',
  'j-dict': 'JDict',
} as const

const DEFAULT_EXTS = ['.vue', '.tsx', '.ts', '.jsx', '.js']

export async function migrateJeecgProject(options: JeecgMigrationOptions): Promise<JeecgMigrationReport> {
  const rootDir = path.resolve(options.rootDir)
  const dryRun = options.dryRun ?? false
  const exts = options.extensions ?? DEFAULT_EXTS
  const renameMap = options.renameMap ?? DEFAULT_RENAME_MAP

  const files = await collectFiles(rootDir, exts)
  const results: JeecgMigrationFileResult[] = []
  const totalReplacements: Record<string, number> = {}

  for (const filePath of files) {
    const raw = await fs.readFile(filePath, 'utf8')
    const { next, replacements } = replaceTags(raw, renameMap)
    const changed = next !== raw
    if (changed && !dryRun) {
      await fs.writeFile(filePath, next, 'utf8')
    }
    results.push({ filePath, changed, replacements })
    for (const [k, v] of Object.entries(replacements)) {
      totalReplacements[k] = (totalReplacements[k] ?? 0) + v
    }
  }

  return {
    rootDir,
    dryRun,
    scannedFiles: files.length,
    changedFiles: results.filter((r) => r.changed).length,
    totalReplacements,
    files: results.filter((r) => r.changed),
  }
}

export function replaceTags(
  input: string,
  renameMap: JeecgComponentRenameMap,
): { next: string; replacements: Record<string, number> } {
  let out = input
  const replacements: Record<string, number> = {}

  for (const [from, to] of Object.entries(renameMap)) {
    const fromEscaped = escapeRegExp(from)
    const openTag = new RegExp(`(<\\s*)${fromEscaped}(\\b)`, 'gi')
    const closeTag = new RegExp(`(<\\s*/\\s*)${fromEscaped}(\\s*>)`, 'gi')

    let count = 0
    out = out.replace(openTag, (_m, g1, g2) => {
      count += 1
      return `${g1}${to}${g2}`
    })
    out = out.replace(closeTag, (_m, g1, g2) => `${g1}${to}${g2}`)

    if (count > 0) replacements[from] = (replacements[from] ?? 0) + count
  }

  return { next: out, replacements }
}

async function collectFiles(rootDir: string, exts: string[]): Promise<string[]> {
  const results: string[] = []
  await walk(rootDir, results, new Set(exts))
  return results
}

async function walk(dir: string, results: string[], exts: Set<string>): Promise<void> {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'build' || entry.name === '.git') {
      continue
    }
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      await walk(full, results, exts)
      continue
    }
    if (entry.isFile()) {
      const ext = path.extname(entry.name)
      if (exts.has(ext)) results.push(full)
    }
  }
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

