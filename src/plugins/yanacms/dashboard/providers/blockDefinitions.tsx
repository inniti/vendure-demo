import { createContext } from "react";
import { BlockDefinition } from "../../types";
import { useBlockDefinitions } from "../hooks/blockDefinitions";

// TODO currently not used. Could be removed

export interface BlockDefinitionsContext {
  data: {
    type: string;
    label: string;
    fields: { name: string; label: string; type: string }[];
  }[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export const BlockDefinitionsContext = createContext<BlockDefinitionsContext>({
  data: [],
  isLoading: false,
  error: null,
  refetch: () => {},
});

export function BlockDefinitionsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data, isLoading, error, refetch } = useBlockDefinitions();

  return (
    <BlockDefinitionsContext.Provider
      value={{
        data: data?.blockDefinitions ?? [],
        isLoading,
        error,
        refetch,
      }}
    >
      {children}
    </BlockDefinitionsContext.Provider>
  );
}
