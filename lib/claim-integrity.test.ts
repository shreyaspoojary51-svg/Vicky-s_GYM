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

async function readContentSurface(): Promise<string> {
  const files = [
    'metadata.json',
    ...(await Promise.all(CONTENT_ROOTS.map(collectContentFiles))).flat(),
  ];
  return (await Promise.all(files.map((file) => readFile(file, 'utf8')))).join('\n');
}

function blockedPhrase(...parts: string[]): RegExp {
  return new RegExp(parts.join(''), 'i');
}

test('public-facing source has no prohibited review, certification, compliance or obsolete capability claims', async () => {
  const content = await readContentSurface();
  // Construct exact blocked expressions from fragments. This prevents this
  // integrity test from embedding and matching the very public copy it bans.
  const prohibited = [
    blockedPhrase('aggregate', 'Rating'),
    blockedPhrase('245', '\\s+reviews'),
    blockedPhrase('DP', 'DP[- ]Aligned'),
    blockedPhrase('Dahisar(?:’|\'|`)s', '\\s+most\\s+trusted'),
    blockedPhrase('Certified', '\\s+trainers'),
    blockedPhrase('Certified', '\\s+floor\\s+coaching'),
    blockedPhrase('server-side', '\\s+Gemini\\s+capability'),
  ];

  for (const pattern of prohibited) {
    assert.doesNotMatch(content, pattern, `Prohibited public claim found: ${pattern}`);
  }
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

test('robots, sitemap, headers and JSON-LD use the atomic public launch gate', async () => {
  const gatedFiles = [
    'app/robots.ts',
    'app/sitemap.ts',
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

  const structuredDataSource = await readFile(
    'components/seo/StructuredData.tsx',
    'utf8'
  );
  assert.match(structuredDataSource, /if \(!PUBLIC_LAUNCH_ENABLED\) return null/);
});

test('demo builds cannot emit organization or location proof through structured data', async () => {
  const home = await readFile('app/page.tsx', 'utf8');
  assert.match(home, /if \(VERIFIED_PUBLIC_CONTENT\) structuredData\.push/);

  const locationView = await readFile('components/sections/LocationPageView.tsx', 'utf8');
  assert.match(locationView, /buildLocationJsonLd/);

  const structuredData = await readFile('components/seo/StructuredData.tsx', 'utf8');
  assert.match(structuredData, /PUBLIC_LAUNCH_ENABLED/);
});
