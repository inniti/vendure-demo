import { PluginCommonModule, Type, VendurePlugin } from "@vendure/core";
import { adminApiExtensions, shopApiExtensions } from "./api/api-extensions";
import { PageAdminResolver } from "./api/page-admin.resolver";
import { PageShopResolver } from "./api/page-shop.resolver";
import { YANACMS_PLUGIN_OPTIONS } from "./constants";
import { PageTranslation } from "./entities/page-translation.entity";
import { Page } from "./entities/page.entity";
import { ConfigService } from "./services/config.service";
import { PageService } from "./services/page.service";
import { PluginInitOptions } from "./types";

@VendurePlugin({
  imports: [PluginCommonModule],
  providers: [
    {
      provide: YANACMS_PLUGIN_OPTIONS,
      useFactory: () => YanacmsPlugin.options,
    },
    PageService,
    ConfigService,
  ],
  configuration: (config) => {
    // Plugin-specific configuration
    // such as custom fields, custom permissions,
    // strategies etc. can be configured here by
    // modifying the `config` object.
    return config;
  },
  compatibility: "^3.4.0",
  entities: [Page, PageTranslation],
  adminApiExtensions: {
    schema: adminApiExtensions,
    resolvers: [PageAdminResolver],
  },
  shopApiExtensions: {
    schema: shopApiExtensions,
    resolvers: [PageShopResolver],
  },
  dashboard: "./dashboard/index.tsx",
})
export class YanacmsPlugin {
  static options: PluginInitOptions;

  static init(options: PluginInitOptions): Type<YanacmsPlugin> {
    this.options = options;
    return YanacmsPlugin;
  }
}
