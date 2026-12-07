import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import {
  isPublicLaunchEnabled,
  PUBLIC_LAUNCH_ENABLED,
  PUBLIC_SITE_ENABLED,
  PUBLIC_SITE_REQUESTED,
  VERIFIED_PUBLIC_CONTENT,
} from './runtime-config.ts';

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
    } else if (
      CONTENT_EXTENSIONS.has(path.extname(entry.name)) &&
      !EXCLUDED_FILES.has(path.normalize(file))
    ) {
      files.push(file);
    }
  }

  return files;
}

async function contentFiles(): Promise<string[]> {
  return ['metadata.json', ...(await Promise.all(CONTENT_ROOTS.map(collectContentFiles))).flat()];
}

const PROHIBITED: Array<{ label: string; pattern: RegExp }> = [
  { label: 'aggregate rating markup', pattern: /aggregateRating/i },
  { label: 'unverified review count', pattern: /245\+?\s+reviews/i },
  { label: 'compliance claim', pattern: /DPDP[- ]Aligned/i },
  { label: 'superlative trust claim', pattern: /Dahisar(?:’|'|`)s\s+most\s+trusted/i },
  { label: 'trainer certification claim', pattern: /Certified\s+trainers/i },
  { label: 'coaching certification claim', pattern: /Certified\s+floor\s+coaching/i },
  { label: 'obsolete AI capability', pattern: /server-side\s+Gemini\s+capability/i },
];

test('public-facing source has no prohibited review, certification, compliance or obsolete capability claims', async () => {
  const violations: string[] = [];

  for (const file of await contentFiles()) {
    const source = await readFile(file, 'utf8');
    const lines = source.split('\n');
    for (const { label, pattern } of PROHIBITED) {
      lines.forEach((line, index) => {
        if (pattern.test(line)) {
          violations.push(`${file}:${index + 1} [${label}] ${line.trim().slice(0, 140)}`);
        }
      });
    }
  }

  assert.equal(
    violations.length,
    0,
    `Found ${violations.length} prohibited public claim(s):\n${violations.join('\n')}`
  );
});

test('all lead forms require an unchecked affirmative consent action', async () => {
  const formFiles = [
    'components/forms/FreeTrialForm.tsx',
    'components/forms/QuickTrialModal.tsx',
    'components/forms/ContactForm.tsx',
  ];

  for (const file of formFiles) {
    const source = await readFile(file, 'utf8');
    assert.match(source, /consent:\s*false/, `${file} must default consent to false`);
    assert.doesNotMatch(source, /defaultChecked/, `${file} must not preselect consent`);
  }
});

test('public launch requires both approval flags', () => {
  assert.equal(isPublicLaunchEnabled(undefined, undefined), false);
  assert.equal(isPublicLaunchEnabled('false', 'false'), false);
  assert.equal(isPublicLaunchEnabled('true', 'false'), false);
  assert.equal(isPublicLaunchEnabled('false', 'true'), false);
  assert.equal(isPublicLaunchEnabled('1', '1'), true);
  assert.equal(isPublicLaunchEnabled('true', 'true'), true);
});

test('safe-demo defaults keep the atomic public launch gate disabled', () => {
  assert.equal(PUBLIC_SITE_REQUESTED, false);
  assert.equal(VERIFIED_PUBLIC_CONTENT, false);
  assert.equal(PUBLIC_LAUNCH_ENABLED, false);
  assert.equal(PUBLIC_SITE_ENABLED, false);
});

test('robots, sitemap, headers, root layout and JSON-LD use the atomic public launch gate', async () => {
  const gatedFiles = [
    'app/robots.ts',
    'app/sitemap.ts',
    'app/layout.tsx',
    'next.config.ts',
    'components/seo/StructuredData.tsx',
  ];

  for (const file of gatedFiles) {
    const source = await readFile(file, 'utf8');
    assert.match(
      source,
      /PUBLIC_LAUNCH_ENABLED|publicLaunchEnabled/,
      `${file} must use the atomic launch gate`
    );
  }

  const sitemapSource = await readFile('app/sitemap.ts', 'utf8');
  assert.match(sitemapSource, /if \(!PUBLIC_LAUNCH_ENABLED\) return \[\]/);

  const structuredDataSource = await readFile('components/seo/StructuredData.tsx', 'utf8');
  assert.match(structuredDataSource, /if \(!PUBLIC_LAUNCH_ENABLED\) return null/);

  const layoutSource = await readFile('app/layout.tsx', 'utf8');
  assert.doesNotMatch(layoutSource, /index:\s*true/, 'root layout must not hard-code index: true');
});

test('demo builds cannot emit organization or location proof through structured data', async () => {
  const home = await readFile('app/page.tsx', 'utf8');
  assert.match(home, /if \(VERIFIED_PUBLIC_CONTENT\) structuredData\.push/);

  const locationView = await readFile('components/sections/LocationPageView.tsx', 'utf8');
  assert.match(locationView, /buildLocationJsonLd/);

  const structuredData = await readFile('components/seo/StructuredData.tsx', 'utf8');
  assert.match(structuredData, /PUBLIC_LAUNCH_ENABLED/);
});
