import { Args, Query, Resolver } from "@nestjs/graphql";
import { Permission } from "@vendure/common/lib/generated-types";
import {
  Allow,
  Ctx,
  ID,
  RelationPaths,
  Relations,
  RequestContext,
} from "@vendure/core";
import { Page } from "../entities/page.entity";
import { PageService } from "../services/page.service";

@Resolver()
export class PageShopResolver {
  constructor(private pageService: PageService) {}

  @Query()
  @Allow(Permission.Public)
  async page(
    @Ctx() ctx: RequestContext,
    @Args() args: { id: ID },
    @Relations(Page) relations: RelationPaths<Page>
  ): Promise<Page | null> {
    const page = await this.pageService.findOne(ctx, args.id, relations);
    if (!page) return null;

    // page.blocks = page.blocks.map((block) => {
    //   return {
    //     ...block,
    //   };
    // });

    return page;
  }

  @Query()
  @Allow(Permission.Public)
  async pageByPath(
    @Ctx() ctx: RequestContext,
    @Args() args: { path: string },
    @Relations(Page) relations: RelationPaths<Page>
  ): Promise<Page | null> {
    return this.pageService.findOneByPath(ctx, args.path, relations);
  }
}
