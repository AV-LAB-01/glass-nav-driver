#!/usr/bin/env node
// Copies the runnable static app + demo + assets into dist/. No dependencies.
// Excludes: CREDENTIALS.md, internal .md docs, v101*/v201*/v301* stub folders,
// tests/, scripts/, node_modules, dist/ itself, package manifests, and .git.
import { readdir, mkdir, copyFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

const EXCLUDE_DIRS = new Set([
  'dist', 'tests', 'scripts', 'node_modules', '.git',
  'v101glass-nav-driver', 'v201glass-nav-driver', 'v301glass-nav-driver'
]);
const EXCLUDE_FILES = new Set(['CREDENTIALS.md', 'package.json', 'package-lock.json']);

function shouldSkip(name, isDir) {
  if (isDir) return EXCLUDE_DIRS.has(name) || !['assets', 'locales', 'store-art'].includes(name);
  if (EXCLUDE_FILES.has(name)) return true;
  if (!/\.(html|css|js|png|jpg|jpeg|svg|ico|webp|woff2?)$/i.test(name) && name !== 'manifest.json' && !/^[a-z]{2}(?:-[A-Z]{2})?\.json$/.test(name)) return true;
  if (/^(?:\.env|credentials)|(?:^|[-_.])(?:key|keys|token|tokens)(?:[-_.]|$)/i.test(name)) return true;
  if (name.toLowerCase().endsWith('.md')) return true; // internal docs stay out of dist
  return false;
}

async function copyTree(srcDir, destDir) {
  const entries = await readdir(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const name = entry.name;
    const isDir = entry.isDirectory();
    if (shouldSkip(name, isDir)) continue;

    const srcPath = join(srcDir, name);
    const destPath = join(destDir, name);

    if (isDir) {
      await mkdir(destPath, { recursive: true });
      await copyTree(srcPath, destPath);
    } else if (entry.isFile()) {
      await mkdir(destDir, { recursive: true });
      await copyFile(srcPath, destPath);
    }
  }
}

async function main() {
  await mkdir(DIST, { recursive: true });
  await copyTree(ROOT, DIST);
  console.log(`Build complete -> ${DIST}`);
}

main().catch((err) => {
  console.error('Build failed:', err);
  process.exitCode = 1;
});
