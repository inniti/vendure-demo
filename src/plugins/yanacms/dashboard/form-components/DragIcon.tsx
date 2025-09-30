import { DragControls } from "framer-motion";
import { GripIcon } from "lucide-react";

export const DragIcon = ({ dragControls }: { dragControls: DragControls }) => {
  return (
    <GripIcon
      onPointerDown={(event) => dragControls.start(event)}
      className="size-4 select-none cursor-grab opacity-50 hover:opacity-100 active:cursor-grabbing active:opacity-100"
    />
  );
};
