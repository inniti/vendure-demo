import { type AnyRoute, Link } from "@tanstack/react-router";
import {
  Button,
  DetailPageButton,
  ListPage,
  PageActionBarRight,
} from "@vendure/dashboard";
import { PlusIcon } from "lucide-react";
import { deletePageDocument, getPagesList } from "../api";

export const PagesListPage = (props: { route: AnyRoute }) => {
  return (
    <ListPage
      pageId="pages-list"
      title="Pages"
      listQuery={getPagesList}
      deleteMutation={deletePageDocument}
      route={props.route}
      customizeColumns={{
        title: {
          cell: ({ row }) => {
            const page = row.original;
            return <DetailPageButton id={page.id} label={page.title} />;
          },
        },
      }}
    >
      <PageActionBarRight>
        <Button asChild>
          <Link to="./new">
            <PlusIcon className="mr-2 h-4 w-4" />
            New page
          </Link>
        </Button>
      </PageActionBarRight>
    </ListPage>
  );
};
