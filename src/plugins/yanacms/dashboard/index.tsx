import { defineDashboardExtension } from "@vendure/dashboard";
import { FileTextIcon } from "lucide-react";
import { pageDetailRoute } from "./routes/page-detail.route";
import { pagesRoute } from "./routes/pages.route";

export default defineDashboardExtension({
  routes: [pagesRoute, pageDetailRoute],
  navSections: [
    {
      id: "yanacms",
      title: "Content",
      icon: FileTextIcon,
      order: 350, // After Customers (400), before Marketing (500)
    },
  ],
  pageBlocks: [],
  actionBarItems: [],
  alerts: [],
  widgets: [],
  customFormComponents: {},
  dataTables: [],
  detailForms: [],
  login: {},
});
