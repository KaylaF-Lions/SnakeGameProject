import display from "./display";
import Snake from "./Snake";
import IWorldView from "./IWorldView";
import IActor from "./IActor";
import ActorCollisionHandlers from "./ActorCollisionManager";
import ArrayIterator from "./ArrayIterator";

class WorldModel {
  private actors: IActor[] = [];
  width: any;
  height: any;
  constructor(private aca: ActorCollisionHandlers) {}

  get snakes(): ArrayIterator {
    const snakeActors = this.actors.filter((a) => a.type === "snake");
    return new ArrayIterator(snakeActors);
  }
}

export default WorldModel;
