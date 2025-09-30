import { LanguageCode } from "@vendure/core";
/**
 * @description
 * The plugin can be configured using the following options:
 */
export interface PluginInitOptions {
  blockDefinitions: BlockDefinition[];
}

export type Block = {
  id: string;
  type: string;
  fields: Record<string, any>;
};

// #region content definition

export type FieldDefinition = {
  /** Name of the field. Can be used in the storefront to identify the field. */
  name: string;
  /** Label of the field. Used as a label in the editorl */
  label?: { languageCode: LanguageCode; value: string }[];
  /** Type of the field. Used in the editor to render the correct input component. */
  type: string;
};

export type BlockDefinition = {
  /** Type of the block. Can be used in the storefront to match UI components. */
  type: string;
  /** Name of the block. Used as a label in the editor. */
  label?: { languageCode: LanguageCode; value: string }[];
  /** The fields that the block can have. */
  fields: FieldDefinition[];
};

// #endregion content definition
