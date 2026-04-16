import WorldModel from "./WorldModel";
import Player from "./Player";

class GameController {
  private world: WorldModel;
  private player1: Player | null = null;
  private player2: Player | null = null;

  constructor(world: WorldModel) {
    this.world = world;
  }

  setPlayer1(player: Player): void {
    this.player1 = player;
  }

  setPlayer2(player: Player): void {
    this.player2 = player;
  }

  run(): void {
    let lastTime = 0;

    const updateFrame = (timeStamp: number) => {
      const elapsedMillieseconds = timeStamp - lastTime;
      if (elapsedMillieseconds > 250) {
        this.world.update(1);
        lastTime += 250;
      }
      requestAnimationFrame(updateFrame);
    };
    requestAnimationFrame(updateFrame);
  }
}

export default GameController;
