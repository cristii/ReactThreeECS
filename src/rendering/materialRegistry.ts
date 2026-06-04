import { MeshStandardMaterial } from 'three';

export const MaterialId = {
  Player: 1,
  Environment: 2,
  Crate: 3,
  Sensor: 4,
  Goal: 5,
} as const;

export function createMaterial(materialId: number): MeshStandardMaterial {
  const color =
    materialId === MaterialId.Player
      ? '#54d6a8'
      : materialId === MaterialId.Environment
        ? '#7f8a93'
        : materialId === MaterialId.Sensor
          ? '#f6d365'
          : materialId === MaterialId.Goal
            ? '#64a6ff'
            : '#d48a4a';
  const material = new MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.04 });
  if (materialId === MaterialId.Sensor || materialId === MaterialId.Goal) {
    material.transparent = true;
    material.opacity = 0.45;
  }
  return material;
}
