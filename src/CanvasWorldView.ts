import IWorldView from "./IWorldView";
import WorldModel from "./WorldModel";

class CanvasWorldView implements IWorldView {
  private scalingFactor: number;
  private worldCanvas: HTMLCanvasElement;
  private context: CanvasRenderingContext2D;

  constructor(scalingFactor: number) {
    this.scalingFactor = scalingFactor;
    this.worldCanvas = document.createElement("canvas");
    this.context = this.worldCanvas.getContext("2d")!;
    document.body.appendChild(this.worldCanvas);
  }

  display(cnvWor: WorldModel) {
    this.worldCanvas.width = cnvWor.width * this.scalingFactor;
    this.worldCanvas.height = cnvWor.height * this.scalingFactor;
    this.context.fillRect(
      cnvWor.snakes.position.x * this.scalingFactor,
      cnvWor.snakes.position.y * this.scalingFactor,
      this.scalingFactor,
      this.scalingFactor
    );
  }
}

export default CanvasWorldView;
