import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { PUBLIC_SITE_ENABLED, VERIFIED_PUBLIC_CONTENT } from './runtime-config.ts';

const CONTENT_EXTENSIONS = new Set(['.ts', '.tsx', '.json', '.md']);
const CONTENT_ROOTS = ['app', 'components', 'lib/config'];
const EXCLUDED_FILES = new Set([
  path.normalize('app/api/lead/route.ts'),
  path.normalize('lib/claim-integrity.test.ts'),
]);

async function collectContentFiles(root: string): Promise<string[]> {
  const entries = await readdir(root, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const file = path.join(root, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectContentFiles(file)));
    } else if (CONTENT_EXTENSIONS.has(path.extname(entry.name)) && !EXCLUDED_FILES.has(path.normalize(file))) {
      files.push(file);
    }
  }

  return files;
}

async function readContentSurface(): Promise<string> {
  const files = [
    'metadata.json',
    ...(await Promise.all(CONTENT_ROOTS.map(collectContentFiles))).flat(),
  ];
  return (await Promise.all(files.map((file) => readFile(file, 'utf8')))).join('\n');
}

test('public-facing source has no prohibited review, certification, compliance or obsolete capability claims', async () => {
  const content = await readContentSurface();

  for (const prohibited of [
    /aggregateRating/i,
    /245\+?\s*(public\s*)?reviews/i,
    /DPDP[- ]Aligned/i,
    /Dahisar(?:'|’)?s most trusted/i,
    /certified trainers/i,
    /certified floor coaching/i,
    /MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API/i,
  ]) {
    assert.equal(prohibited.test(content), false, `Prohibited claim found: ${prohibited}`);
  }
});

test('demo-only claims remain non-indexable unless both launch gates are explicitly enabled', () => {
  assert.equal(PUBLIC_SITE_ENABLED, false);
  assert.equal(VERIFIED_PUBLIC_CONTENT, false);
});

test('every lead form requires an affirmative, unchecked consent action', async () => {
  for (const file of [
    'components/forms/ContactForm.tsx',
    'components/forms/FreeTrialForm.tsx',
    'components/forms/QuickTrialModal.tsx',
  ]) {
    const content = await readFile(file, 'utf8');
    assert.match(content, /consent:\s*false/);
    assert.doesNotMatch(content, /consent:\s*true/);
  }
});

test('demo assets and owner-dependent datasets carry explicit review labels', async () => {
  const valueGrid = await readFile('components/sections/ValueGrid.tsx', 'utf8');
  const homepage = await readFile('app/page.tsx', 'utf8');
  const readiness = await readFile('docs/PRODUCTION_READINESS.md', 'utf8');

  assert.match(valueGrid, /DEMO MEDIA/i);
  assert.match(homepage, /Demo safety gate/i);
  assert.match(readiness, /owner approval/i);
});
