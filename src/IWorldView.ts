import WorldModel from "./WorldModel";

/** Interface representing the World view. */
interface IWorldView {
  /** Display method using the WorldModel that returns nothing */
  display(wo: WorldModel): void;
}

export default IWorldView;
