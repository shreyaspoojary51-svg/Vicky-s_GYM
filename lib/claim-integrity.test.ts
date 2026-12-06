import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const filesThatMustNotContainUnverifiedClaims = [
  'lib/seo.ts',
  'app/page.tsx',
  'app/trainers/page.tsx',
  'app/privacy/page.tsx',
  'app/blog/page.tsx',
  'components/forms/ContactForm.tsx',
  'components/forms/FreeTrialForm.tsx',
  'components/forms/QuickTrialModal.tsx',
];

test('launch-critical surfaces do not contain prohibited proof or compliance claims', async () => {
  const content = (
    await Promise.all(filesThatMustNotContainUnverifiedClaims.map((file) => readFile(file, 'utf8')))
  ).join('\n');

  for (const prohibited of [
    /aggregateRating/i,
    /245\+?\s*(public\s*)?reviews/i,
    /DPDP[- ]Aligned/i,
    /certified trainers/i,
  ]) {
    assert.equal(prohibited.test(content), false, `Prohibited claim found: ${prohibited}`);
  }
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
