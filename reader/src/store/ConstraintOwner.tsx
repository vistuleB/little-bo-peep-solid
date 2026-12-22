import { Accessor, createContext, useContext } from "solid-js";
import { ScaleState } from "./ScaleProvider";

// Only a composite (Boxed) provides ownership. Descendants render at their
// natural size; they must not instantiate their own constraint controller.
export type ConstraintOwner = {
  scale: Accessor<ScaleState>;
  notifySizeChange: () => void;
  registerOutline: (element: HTMLDivElement) => () => void;
};
export const ConstraintOwnerContext = createContext<ConstraintOwner>();
export const useConstraintOwner = () => useContext(ConstraintOwnerContext);
