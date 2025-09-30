import { Reorder, useDragControls } from "motion/react";
import { DragIcon } from "./DragIcon";

export const DraggableListItem = ({
  children,
  item,
  actions,
}: {
  item: any;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}) => {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={dragControls}
      className="grid grid-cols-[1fr_min-content] gap-4 mb-4"
    >
      <div>{children}</div>
      <div className="flex flex-col gap-4 items-center">
        <DragIcon dragControls={dragControls} />
        {actions}
      </div>
    </Reorder.Item>
  );
};
