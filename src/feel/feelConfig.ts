import { defaultFeelProfile, type FeelProfile } from '../engine/engineTypes';

export function mergeFeelProfile(profile: Partial<FeelProfile> | undefined): FeelProfile {
  return { ...defaultFeelProfile, ...profile };
}
