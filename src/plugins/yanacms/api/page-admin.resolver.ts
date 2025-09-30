import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import {
  DeletionResponse,
  Permission,
} from "@vendure/common/lib/generated-types";
import { CustomFieldsObject } from "@vendure/common/lib/shared-types";
import {
  Allow,
  Ctx,
  ID,
  ListQueryOptions,
  PaginatedList,
  RelationPaths,
  Relations,
  RequestContext,
  Transaction,
  TranslationInput,
} from "@vendure/core";
import { Page } from "../entities/page.entity";
import { ConfigService } from "../services/config.service";
import { PageService } from "../services/page.service";
import { Block, BlockDefinition, FieldDefinition } from "../types";

// These can be replaced by generated types if you set up code generation
interface CreatePageInput {
  // Define the input fields here
  title: string;
  path: string;
  blocks: Block[];
  customFields?: CustomFieldsObject;
  translations: Array<TranslationInput<Page>>;
}
interface UpdatePageInput {
  id: ID;
  // Define the input fields here
  title?: string;
  path?: string;
  blocks?: Block[];
  customFields?: CustomFieldsObject;
  translations: Array<TranslationInput<Page>>;
}

@Resolver()
export class PageAdminResolver {
  constructor(
    private pageService: PageService,
    private configService: ConfigService
  ) {}

  @Query()
  @Allow(Permission.SuperAdmin)
  async page(
    @Ctx() ctx: RequestContext,
    @Args() args: { id: ID },
    @Relations(Page) relations: RelationPaths<Page>
  ): Promise<Page | null> {
    return this.pageService.findOne(ctx, args.id, relations);
  }

  @Query()
  @Allow(Permission.SuperAdmin)
  async pages(
    @Ctx() ctx: RequestContext,
    @Args() args: { options: ListQueryOptions<Page> },
    @Relations(Page) relations: RelationPaths<Page>
  ): Promise<PaginatedList<Page>> {
    return this.pageService.findAll(ctx, args.options || undefined, relations);
  }

  @Query()
  @Allow(Permission.SuperAdmin)
  async blockDefinitions(
    @Ctx() ctx: RequestContext
  ): Promise<
    { type: string; label: string; fields: { name: string;label: string; type: string }[] }[]
  > {
    return this.configService.getBlockDefinitions(ctx);
  }

  @Mutation()
  @Transaction()
  @Allow(Permission.SuperAdmin)
  async createPage(
    @Ctx() ctx: RequestContext,
    @Args() args: { input: CreatePageInput }
  ): Promise<Page> {
    return this.pageService.create(ctx, args.input);
  }

  @Mutation()
  @Transaction()
  @Allow(Permission.SuperAdmin)
  async updatePage(
    @Ctx() ctx: RequestContext,
    @Args() args: { input: UpdatePageInput }
  ): Promise<Page> {
    return this.pageService.update(ctx, args.input);
  }

  @Mutation()
  @Transaction()
  @Allow(Permission.SuperAdmin)
  async deletePage(
    @Ctx() ctx: RequestContext,
    @Args() args: { id: ID }
  ): Promise<DeletionResponse> {
    return this.pageService.delete(ctx, args.id);
  }
}
