import Snake from "./Snake";
import WorldModel from "./WorldModel";
import Point from "./Point";

class SnakeController {
  private slitherer: Snake;
  private snakeWorld: WorldModel;

  constructor(s: Snake, w: WorldModel) {
    this.slitherer = s;
    this.snakeWorld = w;
  }

  /** Turns the snake left */
  turnSnakeLeft() {
    this.slitherer.turnLeft();
  }

  /** Turns the snake right */
  turnSnakeRight() {
    this.slitherer.turnRight();
  }

  get snakePosition(): Point {
    return this.slitherer.position;
  }

  get snakeDirection() {
    return this.slitherer.direction;
  }

  get worldWidth() {
    return this.snakeWorld.width;
  }

  get worldHeight() {
    return this.snakeWorld.height;
  }
}

export default SnakeController;
