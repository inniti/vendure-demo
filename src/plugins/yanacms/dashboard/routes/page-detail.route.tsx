import {
  DashboardRouteDefinition,
  detailPageRouteLoader,
} from "@vendure/dashboard";
import { pageDetailDocument } from "../api";
import { PageDetailsPage } from "../pages/page-details.page";

export const pageDetailRoute: DashboardRouteDefinition = {
  path: "/pages/$id",
  loader: detailPageRouteLoader({
    queryDocument: pageDetailDocument,
    breadcrumb: (isNew, entity) => [
      { path: "/pages", label: "Pages" },
      isNew ? "New page" : entity?.title,
    ],
  }),
  component: (route) => {
    return <PageDetailsPage route={route} />;
  },
};
