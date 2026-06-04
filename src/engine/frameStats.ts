import type { SystemStage } from './systemStages';

export interface FrameStats {
  fps: number;
  frameMs: number;
  fixedSteps: number;
  entityCount: number;
  rigidBodyCount: number;
  contactCount: number;
  systemTimings: Partial<Record<SystemStage, number>>;
  totalWorkMs: number;
}

export function createFrameStats(): FrameStats {
  return {
    fps: 0,
    frameMs: 0,
    fixedSteps: 0,
    entityCount: 0,
    rigidBodyCount: 0,
    contactCount: 0,
    systemTimings: {},
    totalWorkMs: 0,
  };
}

export function beginFrameStats(stats: FrameStats, frameDelta: number): void {
  stats.fps = frameDelta > 0 ? 1 / frameDelta : 0;
  stats.frameMs = frameDelta * 1000;
  stats.fixedSteps = 0;
  stats.contactCount = 0;
  stats.systemTimings = {};
  stats.totalWorkMs = 0;
}
