import { AnyRoute, useNavigate } from "@tanstack/react-router";
import {
  Button,
  CustomFieldsPageBlock,
  DetailFormGrid,
  Input,
  Page,
  PageActionBar,
  PageActionBarRight,
  PageBlock,
  PageLayout,
  PageTitle,
  PermissionGuard,
  TranslatableFormFieldWrapper,
  useDetailPage,
  useLocalFormat,
} from "@vendure/dashboard";
import { toast } from "sonner";

import type { Block } from "../../types";
import {
  createPageDocument,
  pageDetailDocument,
  updatePageDocument,
} from "../api";
import { BlocksEditor } from "../form-components/BlocksEditor";
import { BlockDefinitionsProvider } from "../providers/blockDefinitions";

export const PageDetailsPage = ({ route }: { route: AnyRoute }) => {
  const params = route.useParams();
  const navigate = useNavigate();
  const creatingNewEntity = params.id === "new";

  const { form, submitHandler, entity, isPending, resetForm } = useDetailPage({
    queryDocument: pageDetailDocument,
    createDocument: createPageDocument,
    updateDocument: updatePageDocument,
    setValuesForUpdate: (page) => {
      return {
        id: page?.id ?? "",
        title: page?.title ?? "",
        path: page?.path ?? "",
        blocks: page?.blocks ?? [],
        customFields: page?.customFields ?? {},
        translations: page?.translations ?? [],
      };
    },
    params: { id: params.id },
    onSuccess: async (data) => {
      toast("Successfully updated page");
      resetForm();
      if (creatingNewEntity) {
        await navigate({ to: `../$id`, params: { id: data.id } });
      }
    },
    onError: (err) => {
      toast("Failed to update page", {
        description: err instanceof Error ? err.message : "Unknown error",
      });
    },
  });

  const requiredUpdatePermissions = [
    /* "UpdatePage" */
  ];

  const { formatDate } = useLocalFormat();

  return (
    <BlockDefinitionsProvider>
      <Page pageId="page-detail" form={form} submitHandler={submitHandler}>
        <PageTitle>
          {creatingNewEntity ? "New page" : (entity?.title ?? "")}
        </PageTitle>
        <PageActionBar>
          <PageActionBarRight>
            <PermissionGuard requires={requiredUpdatePermissions}>
              <Button
                type="submit"
                disabled={
                  !form.formState.isDirty ||
                  !form.formState.isValid ||
                  isPending
                }
              >
                Update
              </Button>
            </PermissionGuard>
          </PageActionBarRight>
        </PageActionBar>
        <PageLayout>
          <PageBlock column="side" blockId="details">
            <div className="flex flex-col gap-3">
              <div>
                <div className="font-medium text-muted-foreground text-xs">
                  Created at
                </div>
                <div className="text-sm">
                  {formatDate(entity?.createdAt, {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground text-xs">
                  Updated at
                </div>
                <div className="text-sm">
                  {formatDate(entity?.updatedAt, {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </div>
              </div>
            </div>
          </PageBlock>

          <PageBlock column="main" blockId="general">
            <DetailFormGrid>
              <TranslatableFormFieldWrapper
                control={form.control}
                name="title"
                label="Title"
                render={({ field }) => <Input {...field} />}
              />
              <TranslatableFormFieldWrapper
                control={form.control}
                name="path"
                label="Path"
                render={({ field }) => <Input {...field} />}
              />
            </DetailFormGrid>
          </PageBlock>
          <PageBlock column="main" blockId="blocks" title="Blocks">
            <TranslatableFormFieldWrapper
              control={form.control}
              name="blocks"
              render={({ field }) => {
                // TODO: check where blocks with empty properties come from
                const blocks: Block[] = (field.value || []).filter(
                  (block) => !!block.type
                );
                return (
                  <BlocksEditor
                    value={blocks}
                    onChange={field.onChange}
                    name="blocks"
                    onBlur={field.onBlur}
                    ref={field.ref}
                  />
                );
              }}
            />
          </PageBlock>
          <CustomFieldsPageBlock
            column="main"
            entityType="Page"
            control={form.control}
          />
        </PageLayout>
      </Page>
    </BlockDefinitionsProvider>
  );
};
