import { z } from 'zod';

const vec3 = z.tuple([z.number(), z.number(), z.number()]);
const quat = z.tuple([z.number(), z.number(), z.number(), z.number()]).optional();

export const levelEntitySchema = z.object({
  uid: z.string(),
  archetype: z.string().optional(),
  components: z.object({
    transform: z.object({
      position: vec3,
      rotation: quat,
      scale: vec3.optional(),
    }),
    physics: z
      .object({
        bodyType: z.enum(['fixed', 'dynamic', 'kinematic']),
        lockRotations: z.boolean().optional(),
      })
      .optional(),
    collider: z
      .object({
        shape: z.enum(['cuboid', 'ball', 'capsule']),
        size: vec3.optional(),
        radius: z.number().optional(),
        halfHeight: z.number().optional(),
        sensor: z.boolean().optional(),
        materialId: z.number().optional(),
        layer: z.enum(['Player', 'Environment', 'DynamicObject', 'Enemy', 'Sensor', 'Projectile']).optional(),
      })
      .optional(),
    render: z
      .object({
        mesh: z.enum(['cube', 'ball', 'capsule']).optional(),
        materialId: z.number().optional(),
        visible: z.boolean().optional(),
      })
      .optional(),
    player: z.boolean().optional(),
    cameraTarget: z.boolean().optional(),
    checkpoint: z.boolean().optional(),
    trigger: z.string().optional(),
  }),
});

export const levelSchema = z.object({
  version: z.literal(1),
  scene: z.object({
    name: z.string(),
    gravity: vec3.default([0, -9.81, 0]),
  }),
  assets: z.array(z.object({ id: z.string(), type: z.string(), url: z.string().optional() })).default([]),
  feelProfile: z.record(z.string(), z.number()).default({}),
  entities: z.array(levelEntitySchema),
  beats: z.array(z.object({ id: z.string(), note: z.string().optional() })).default([]),
});

export type LevelData = z.infer<typeof levelSchema>;
export type LevelEntityData = z.infer<typeof levelEntitySchema>;
