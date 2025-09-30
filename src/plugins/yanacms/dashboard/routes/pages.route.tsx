import { DashboardRouteDefinition } from "@vendure/dashboard";
import { PagesListPage } from "../pages/pages-list.page";

export const pagesRoute: DashboardRouteDefinition = {
  navMenuItem: {
    // The section where this item should appear
    sectionId: "yanacms",
    // Unique identifier for this menu item
    id: "yanacms-pages",
    // Display text in the navigation
    title: "Pages",
  },
  path: "/pages",
  loader: () => ({
    breadcrumb: "Pages",
  }),
  component: (route) => <PagesListPage route={route} />,
};
