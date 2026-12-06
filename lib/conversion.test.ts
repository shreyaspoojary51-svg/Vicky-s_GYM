import assert from 'node:assert/strict';
import test from 'node:test';
import { getGoalPlan, GOAL_PLAN_IDS, GOAL_PLANS } from './conversion';

test('goal planner exposes one complete plan for every supported id', () => {
  assert.equal(GOAL_PLANS.length, GOAL_PLAN_IDS.length);
  assert.deepEqual(
    GOAL_PLANS.map((plan) => plan.id),
    [...GOAL_PLAN_IDS]
  );

  for (const plan of GOAL_PLANS) {
    assert.ok(plan.headline.length > 10);
    assert.ok(plan.summary.length > 40);
    assert.ok(plan.equipment.length >= 3);
    assert.ok(plan.ctaLabel.length > 5);
  }
});

test('goal planner falls back safely when an unknown id is supplied', () => {
  assert.equal(getGoalPlan('unknown').id, 'fat-loss');
  assert.equal(getGoalPlan('strength').id, 'strength');
});
