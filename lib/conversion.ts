export const GOAL_PLAN_IDS = ['fat-loss', 'strength', 'first-timer', 'mobility'] as const;

export type GoalPlanId = (typeof GOAL_PLAN_IDS)[number];

export interface GoalPlan {
  id: GoalPlanId;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  cadence: string;
  sessionOne: string;
  coachingFocus: string;
  firstMilestone: string;
  equipment: string[];
  ctaLabel: string;
}

export const GOAL_PLANS: GoalPlan[] = [
  {
    id: 'fat-loss',
    label: 'Lose fat & build stamina',
    shortLabel: 'Fat loss',
    headline: 'Build an engine you can maintain.',
    summary:
      'A practical mix of full-body strength, low-impact cardio and progressive turf work. No punishment circuits or crash-diet promises.',
    cadence: '3–4 coached sessions per week',
    sessionOne: 'Movement screen, baseline lifts and a sustainable weekly schedule.',
    coachingFocus: 'Technique, progressive workload and consistency around your real routine.',
    firstMilestone: 'Complete a repeatable two-week training rhythm with stable form.',
    equipment: ['Cardio studio', 'Selectorised strength', 'Functional turf'],
    ctaLabel: 'Plan my first session',
  },
  {
    id: 'strength',
    label: 'Build strength & muscle',
    shortLabel: 'Strength',
    headline: 'Progress the lifts that matter.',
    summary:
      'Structured compound and accessory work with enough free-weight depth to progress without waiting for one crowded station.',
    cadence: '4 focused sessions per week',
    sessionOne: 'Form check on squat, press and pull patterns, then starting loads.',
    coachingFocus: 'Stable technique, measured progression and fatigue management.',
    firstMilestone: 'Own a repeatable programme and record clean baseline numbers.',
    equipment: ['Free weights', 'Cable stations', 'Plate-loaded machines'],
    ctaLabel: 'Get my strength baseline',
  },
  {
    id: 'first-timer',
    label: 'Start without feeling lost',
    shortLabel: 'First gym',
    headline: 'Know exactly what to do on Day 1.',
    summary:
      'A low-pressure floor introduction for people who want guidance, clear machine setup and a routine they can repeat independently.',
    cadence: '3 confidence-building sessions per week',
    sessionOne: 'Floor tour, machine setup, warm-up and six foundational movements.',
    coachingFocus: 'Confidence, safe setup and removing uncertainty from every station.',
    firstMilestone: 'Walk in and complete your starter routine without guessing.',
    equipment: ['Guided machines', 'Cardio studio', 'Mobility zone'],
    ctaLabel: 'Book my beginner walkthrough',
  },
  {
    id: 'mobility',
    label: 'Move better & return safely',
    shortLabel: 'Mobility',
    headline: 'Rebuild capacity, not ego.',
    summary:
      'Controlled strength and mobility work matched to your current range. Medical clearance may be required after an injury or procedure.',
    cadence: '2–3 controlled sessions per week',
    sessionOne: 'Training-history discussion, movement observations and safe exercise options.',
    coachingFocus: 'Range, control and gradual loading within an appropriate scope.',
    firstMilestone: 'Complete a comfortable, repeatable movement session without flare-ups.',
    equipment: ['Cable stations', 'Mobility zone', 'Low-impact cardio'],
    ctaLabel: 'Discuss my starting point',
  },
];

export function getGoalPlan(id: string): GoalPlan {
  return GOAL_PLANS.find((plan) => plan.id === id) ?? GOAL_PLANS[0];
}
