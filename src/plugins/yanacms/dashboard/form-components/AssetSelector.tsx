import {
  createRelationSelectorConfig,
  DashboardFormComponentProps,
  graphql,
  SingleRelationInput,
  MultiRelationInput,
} from "@vendure/dashboard";
import { api } from "@/vdb/graphql/api";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { TrashIcon } from "lucide-react";

const assetListQuery = graphql(`
  query GetAssetsForSelection($options: AssetListOptions) {
    assets(options: $options) {
      items {
        id
        name
        type
      }
      totalItems
    }
  }
`);

const getAssetPreviewsQuery = graphql(`
  query GetAssetPreviews($ids: [String!]!) {
    assets(options: { filter: { id: { in: $ids } } }) {
      items {
        id
        name
        preview
        width
        height
      }
    }
  }
`);

const asssetConfig = createRelationSelectorConfig({
  listQuery: assetListQuery,
  idKey: "id",
  labelKey: "name",
  placeholder: "Search assets...",
  buildSearchFilter: (term: string) => ({
    name: { contains: term },
  }),
});

export function AssetSelector(
  props: DashboardFormComponentProps & { multiple: boolean }
) {
  const queryClient = useQueryClient();

  const queryKey = [`assetPreviews_${props.name}`];

  const { data } = useQuery({
    queryKey,
    queryFn: () => {
      return api.query(getAssetPreviewsQuery, { ids: props.value });
    },
    retry: false,
  });

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey });
  }, [props.value]);

  const previews = data?.assets.items || [];

  const onChange = (value: string | string[]) => {
    const ids = Array.isArray(value) ? value : [value];
    queryClient.invalidateQueries({ queryKey });
    props.onChange?.(ids);
  };

  const removeFromSelection = (id: string) => {
    const ids = props.value.filter((_id) => _id !== id);
    debugger;
    props.onChange?.(ids);
  };

  return (
    <div>
      <div className="mb-4 grid gap-2 grid-flow-col auto-cols-max">
        {previews.map((preview) => {
          return (
            <div
              key={`asset_${preview.id}`}
              className="rounded-lg border p-1 group relative"
            >
              <img
                src={preview.preview}
                alt={preview.name}
                className="block object-cover rounded-lg h-24 w-24 transition-opacity group-hover:opacity-20 group-focus-within:opacity-20"
                width={preview.width}
                height={preview.height}
                draggable={false}
              />
              <div
                className="opacity-0 rounded-lg absolute inset-0 flex justify-center items-center select-none cursor-pointer transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary"
                onClick={() => removeFromSelection(preview.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    removeFromSelection(preview.id);
                  }
                }}
                tabIndex={0}
              >
                <TrashIcon />
              </div>
            </div>
          );
        })}
      </div>
      <div>
        {props.multiple ? (
          <MultiRelationInput
            config={asssetConfig}
            name={props.name}
            value={props.value}
            onChange={onChange}
            disabled={props.disabled}
            onBlur={props.onBlur}
            ref={props.ref}
          />
        ) : (
          <SingleRelationInput
            config={asssetConfig}
            name={props.name}
            value={props.value}
            onChange={onChange}
            disabled={props.disabled}
            onBlur={props.onBlur}
            ref={props.ref}
          />
        )}
      </div>
    </div>
  );
}
