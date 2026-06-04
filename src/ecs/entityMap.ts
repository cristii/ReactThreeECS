export class EntityMap {
  private uidToEntity = new Map<string, number>();

  set(uid: string, eid: number): void {
    this.uidToEntity.set(uid, eid);
  }

  get(uid: string): number | undefined {
    return this.uidToEntity.get(uid);
  }

  clear(): void {
    this.uidToEntity.clear();
  }
}
