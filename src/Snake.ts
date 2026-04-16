import display from "./display";
import Point from "./Point";
import ICollidable from "./ICollidable";
import IActor from "./IActor";

// place your code on line 5 above the export statement below
/** Class representing a Snake. */
class Snake implements ICollidable {
  turnRight() {
    throw new Error("Method not implemented.");
  }
  turnLeft() {
    throw new Error("Method not implemented.");
  }
  private isCurrentlyActive: boolean = true;
  private parts: Point[] = [];

  constructor() {
    this.isCurrentlyActive = true;
  }

  update(): void {
    this.move();
  }

  die(): void {
    this.isCurrentlyActive = false;
  }

  get isActive(): boolean {
    return this.isCurrentlyActive;
  }
  get type(): string {
    return "snake";
  }
  get position(): Point {
    return this.parts[0];
  } // Head

  didCollide(other: IActor): boolean {
    if (other.type !== "snake") {
      return this.position.equals(other.position);
    } else if (other === this) {
      return false;
    } else {
      return false;
    }
  }

  grow(): void {
    const tail = this.parts[this.parts.length - 1];
    let newX = tail.x;
    let newY = tail.y;

    if (this.direction === "right") newX--;
    else if (this.direction === "left") newX++;
    else if (this.direction === "down") newY--;
    else if (this.direction === "up") newY++;

    this.parts.push(new Point(newX, newY));
  }

  private move(): void {
    / existing move logic */;
  }
  private direction: string = "right";
}

export default Snake;
