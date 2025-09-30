import { FormFieldWrapper, Input, RichTextInput } from "@vendure/dashboard";
import { useContext } from "react";
import { Block } from "../../types";
import { BlockDefinitionsContext } from "../providers/blockDefinitions";
import { AssetSelector } from "./AssetSelector";

export const BlockEditor = ({
  block,
  onChange,
}: {
  block: Block;
  onChange?: (fields: Record<string, any>) => void;
}) => {
  const { data: blockDefinitions } = useContext(BlockDefinitionsContext);

  const id = Math.random().toString(36).substring(2, 15);

  const blockDefinition = blockDefinitions.find((b) => b.type === block.type);
  const fieldDefinitions = blockDefinition?.fields || [];

  const onFieldChange = (name: string, value: any) => {
    const newFields = { ...block.fields, [name]: value };
    onChange?.(newFields);
  };

  return (
    <div className="px-4 pt-2 pb-4 border rounded-xl relative">
      <div className="mb-2">
        <code className="text-xs text-muted-foreground select-none">
          {blockDefinition?.label || block.type}
        </code>
      </div>
      <div className="flex flex-col gap-6">
        {fieldDefinitions.map((fieldDefinition, idx) => {
          const fieldValue = block.fields[fieldDefinition.name];

          return (
            <FormFieldWrapper
              name={fieldDefinition.name}
              label={fieldDefinition.label}
              key={`${block.type}.${fieldDefinition.name}`}
              render={() => {
                switch (fieldDefinition?.type) {
                  case "string":
                    return (
                      <Input
                        onChange={(event) =>
                          onFieldChange(
                            fieldDefinition.name,
                            event.target.value
                          )
                        }
                        name={`${block.type}.${fieldDefinition.name}`}
                        onBlur={() => {}}
                        ref={null}
                        value={fieldValue as unknown as string}
                      />
                    );
                  case "richtext":
                    return (
                      <RichTextInput
                        onChange={(value) =>
                          onFieldChange(fieldDefinition.name, value)
                        }
                        name={`${block.type}.${fieldDefinition.name}`}
                        onBlur={() => {}}
                        ref={null}
                        value={fieldValue as unknown as string}
                      />
                    );
                  case "assets":
                    let value: string[] = [];
                    if (fieldValue) {
                      value = Array.isArray(fieldValue)
                        ? fieldValue.filter(Boolean)
                        : typeof fieldValue === "string"
                          ? [fieldValue]
                          : [];
                    }
                    return (
                      <AssetSelector
                        onChange={(value) =>
                          onFieldChange(fieldDefinition.name, value)
                        }
                        name={`${block.type}.${fieldDefinition.name}_${id}`}
                        multiple
                        onBlur={() => {}}
                        ref={null}
                        value={value}
                      />
                    );
                }
                return (
                  <div className="text-orange-500 text-sm">
                    Unsupported field type {fieldDefinition?.type}
                  </div>
                );
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
