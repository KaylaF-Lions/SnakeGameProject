import Point from "./Point";

interface IActor {
  update(): void;
  get position(): Point;
  get isActive(): boolean;
  get type(): string;
}

interface ICollidable extends IActor {
  didCollide(other: IActor): boolean;
}

interface ICollisionHandler {
  applyAction(collider: IActor, collided: IActor): void;
}

export default IActor;
