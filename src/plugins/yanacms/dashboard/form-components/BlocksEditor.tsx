import {
  Button,
  DashboardFormComponent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@vendure/dashboard";
import { PlusIcon, TrashIcon } from "lucide-react";
import { Reorder } from "motion/react";
import { useContext } from "react";
import type { Block } from "../../types";
import { BlockDefinitionsContext } from "../providers/blockDefinitions";
import { BlockEditor } from "./BlockEditor";
import { DraggableListItem } from "./DraggableListItem";

function generateId() {
  return Math.random().toString(36).substring(2, 15);
}

export const BlocksEditor: DashboardFormComponent = (props) => {
  const { data: blockDefinitions } = useContext(BlockDefinitionsContext);

  const blocks: Block[] = (props.value || []).map((block) => {
    return {
      ...block,
      id: block.id || generateId(),
    };
  });

  const onBlockChange = (idx: number, fields: Record<string, any>) => {
    const updatedBlock: Block = {
      ...blocks[idx],
      fields: { ...fields },
    };

    const newBlocks = [];
    for (let i = 0; i < blocks.length; i++) {
      if (i === idx) {
        newBlocks.push(updatedBlock);
      } else {
        newBlocks.push(blocks[i]);
      }
    }

    props.onChange?.(newBlocks);
  };

  const addBlock = (type: string) => {
    const blockDefinition = blockDefinitions.find((b) => b.type === type);
    if (Array.isArray(blockDefinition?.fields)) {
      const fields = blockDefinition.fields.reduce(
        (init, fieldDefinition) => {
          const defaultValue = fieldDefinition.type === "string" ? "" : null;
          Object.assign(init, { [fieldDefinition.name]: defaultValue });
          return init;
        },
        {} as (typeof blockDefinition.fields)[number]
      );
      const newBlocks = [...blocks, { id: generateId(), type, fields }];

      props.onChange?.(newBlocks);
    }
  };

  const removeBlock = (idx: number) => {
    const newBlocks = [...blocks];
    newBlocks.splice(idx, 1);
    props.onChange?.(newBlocks);
  };

  const onReorder = (list: Block[]) => {
    props.onChange?.(list);
  };

  return (
    <div>
      <Reorder.Group
        axis="y"
        onReorder={onReorder}
        values={blocks}
        className="relative list-none p-0 m-0"
      >
        {blocks.map((block, idx) => {
          return (
            <DraggableListItem
              key={block.id}
              item={block}
              actions={
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeBlock(idx)}
                  className="opacity-50 hover:opacity-100 focus-visible:opacity-100"
                >
                  <TrashIcon />
                </Button>
              }
            >
              <BlockEditor
                block={block}
                onChange={(fields) => onBlockChange(idx, fields)}
              />
            </DraggableListItem>
          );
        })}
      </Reorder.Group>

      <div className="mt-8 flex items-center border-t border-t-gray-200 pt-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <PlusIcon />
              Add Block
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {blockDefinitions.map((blockDefinition) => (
              <DropdownMenuItem
                onSelect={() => addBlock(blockDefinition.type)}
                key={`add_block_type_${blockDefinition.type}`}
              >
                {blockDefinition.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
