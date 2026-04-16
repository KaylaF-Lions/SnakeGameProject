import Player from "./Player";
import Snake from "./Snake";
import SnakeController from "./SnakeController";
import Point from "./Point";

class AvoidWallsPlayer extends Player {
  sc: any;
  constructor(sc: SnakeController) {
    super(sc);
  }

  makeTurn(): void {
    const snakeDirection = this.sc.snakeDirection;
    const snakePosition = this.sc.snakePosition;
    const worldHeight = this.sc.worldHeight;
    if (
      snakeDirection === "left" &&
      snakePosition.x === 0 &&
      snakePosition.y < worldHeight
    ) {
      this.sc.LSnaketurn();
    }
  }
}

export default AvoidWallsPlayer;
