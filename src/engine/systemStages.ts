export const systemStages = [
  'PreFrame',
  'FixedInput',
  'FixedAI',
  'FixedGameplay',
  'FixedPhysicsPreSync',
  'FixedPhysicsStep',
  'FixedPhysicsPostSync',
  'FixedContacts',
  'FixedEvents',
  'FixedTransforms',
  'RenderPrepare',
  'RenderSync',
  'Debug',
  'PostFrame',
] as const;

export type SystemStage = (typeof systemStages)[number];
