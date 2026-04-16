import SnakeController from "./SnakeController";

/** Abstract class representing the player. */
abstract class Player {
  protected snco: SnakeController;

  /** Creates the Player using the SnakeController. */
  constructor(sc: SnakeController) {
    this.snco = sc;
  }

  /** Abstract method used when the player wants to turn the snake. */
  abstract makeTurn(): void;
}

export default Player;
