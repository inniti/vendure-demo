import { Inject, Injectable } from "@nestjs/common";
import {
  LanguageCode,
  RequestContext,
  ConfigService as VendureConfigService,
} from "@vendure/core";
import { YANACMS_PLUGIN_OPTIONS } from "../constants";
import { PluginInitOptions } from "../types.d";

@Injectable()
export class ConfigService {
  constructor(
    @Inject(YANACMS_PLUGIN_OPTIONS) private options: PluginInitOptions,
    private vendureConfigService: VendureConfigService
  ) {}

  private translateLabel(
    candidates: { languageCode: LanguageCode; value: string }[],
    ctx: RequestContext
  ) {
    const defaultLanguage = this.vendureConfigService.defaultLanguageCode;
    const label = candidates.find(
      (candidate) => candidate.languageCode === ctx.languageCode
    )?.value;
    if (!label) {
      return candidates.find(
        (candidate) => candidate.languageCode === defaultLanguage
      )?.value;
    }
    return label;
  }

  async getBlockDefinitions(ctx: RequestContext) {
    return this.options.blockDefinitions.map((def) => {
      return {
        type: def.type,
        fields: def.fields.map((def) => {
          return {
            label: this.translateLabel(def.label || [], ctx) || def.type,
            name: def.name,
            type: def.type,
          };
        }),
        label: this.translateLabel(def.label || [], ctx) || def.type,
      };
    });
  }
}
