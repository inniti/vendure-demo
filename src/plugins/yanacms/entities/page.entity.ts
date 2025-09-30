import {
  DeepPartial,
  HasCustomFields,
  LocaleString,
  Translatable,
  Translation,
  VendureEntity,
} from "@vendure/core";
import { Column, Entity, OneToMany } from "typeorm";

import { Block } from "../types";
import { PageTranslation } from "./page-translation.entity";

export class PageCustomFields {}

@Entity()
export class Page
  extends VendureEntity
  implements Translatable, HasCustomFields
{
  constructor(input?: DeepPartial<Page>) {
    super(input);
  }

  @Column((type) => PageCustomFields)
  customFields: PageCustomFields;

  title: LocaleString;
  path: LocaleString;
  blocks: Block[];

  @OneToMany((type) => PageTranslation, (translation) => translation.base, {
    eager: true,
  })
  translations: Array<Translation<Page>>;
}
