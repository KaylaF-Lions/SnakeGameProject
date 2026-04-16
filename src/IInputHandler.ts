import SnakeController from "./SnakeController";

/** Interface representing the InputHandler */
interface IInputHandler {
  madeLeftMove(): boolean;

  madeRightMove(): boolean;

  resetLeftMove(): void;

  resetRightMove(): void;
}

export default IInputHandler;
