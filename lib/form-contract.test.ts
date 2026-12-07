import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { freeTrialSchema, GOAL_OPTIONS, TIME_OPTIONS } from './validations.ts';

const FORM_FILES = [
  'components/forms/FreeTrialForm.tsx',
  'components/forms/QuickTrialModal.tsx',
  'components/forms/ContactForm.tsx',
];

test('every formType sent by a form is accepted by the lead API schema', async () => {
  const seen = new Set<string>();

  for (const file of FORM_FILES) {
    const source = await readFile(file, 'utf8');
    const matches = [...source.matchAll(/formType:\s*'([^']+)'/g)].map((m) => m[1]);
    assert.ok(matches.length > 0, `${file} must send an explicit formType`);

    for (const formType of matches) {
      seen.add(formType);
      const parsed = freeTrialSchema.safeParse({
        fullName: 'Contract Test',
        phone: '9833487070',
        email: '',
        branch: 'Dahisar West',
        preferredTime: TIME_OPTIONS[0],
        goal: GOAL_OPTIONS[0],
        heardFrom: 'Other',
        consent: true,
        website: '',
        formType,
      });
      assert.ok(parsed.success, `${file} sends formType '${formType}', which the API rejects`);
    }
  }

  assert.ok(seen.size >= 2, 'expected at least two distinct form types across lead forms');
});
