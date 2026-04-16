import ICollisionHandler from "./ICollisionHander";
import IActor from "./IActor";

class ActorCollisionHandlers {
  private pairs: Map<string, ICollisionHandler> = new Map();

  private toKey(colliderType: string, collidedType: string): string {
    return `${colliderType},${collidedType}`;
  }

  addCollisionAction(
    colliderType: string,
    collidedType: string,
    actionApplicator: ICollisionHandler
  ): void {
    this.pairs.set(this.toKey(colliderType, collidedType), actionApplicator);
  }

  hasCollisionAction(colliderType: string, collidedType: string): boolean {
    return this.pairs.has(this.toKey(colliderType, collidedType));
  }

  applyCollisionAction(collider: IActor, collided: IActor): void {
    const key = this.toKey(collider.type, collided.type);
    if (this.pairs.has(key)) {
      this.pairs.get(key)!.applyAction(collider, collided);
    }
  }
}

export default ActorCollisionHandlers;
