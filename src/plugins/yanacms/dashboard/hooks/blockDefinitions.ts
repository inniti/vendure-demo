import { api } from "@/vdb/graphql/api";
import { getBlockDefinitions } from "../api";
import { useQuery } from "@tanstack/react-query";

export const useBlockDefinitions = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["blockDefinitions"],
    queryFn: () => {
      return api.query(getBlockDefinitions);
    },
    retry: false,
  });

  return { data, isLoading, error, refetch };
};
