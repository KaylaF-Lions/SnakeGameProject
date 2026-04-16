import Snake from "./Snake";
import ICollisionHandler from "./ICollisionHander";
import Food from "./Food";

class SnakeFoodCollisionHandler implements ICollisionHandler {
  applyAction(snake: Snake, food: Food): void {
    food.eat();
    snake.grow();
  }
}

class SnakeSnakeCollisionHandler implements ICollisionHandler {
  applyAction(snake1: Snake, snake2: Snake): void {
    snake1.die();
  }
}

export default SnakeFoodCollisionHandler;