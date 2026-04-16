import Player from "./Player";
import SnakeController from "./SnakeController";
import IInputHandler from "./IInputHandler";

class HumanPlayer extends Player {
    private snakeController: SnakeController;
    private inputHandler: IInputHandler;
  
    constructor(snakeController: SnakeController, inputHandler: IInputHandler) {
      super(snakeController);
      this.snakeController = snakeController;
      this.inputHandler = inputHandler;
    }
  
    makeTurn(): void {
      if (this.inputHandler.madeLeftMove()) {
        this.snakeController.LSnaketurn();
        this.inputHandler.resetLeftMove();
      } else if (this.inputHandler.madeRightMove()) {
        this.snakeController.RSnaketurn();
        this.inputHandler.resetRightMove();
      }
    }
  }

  export default HumanPlayer;
