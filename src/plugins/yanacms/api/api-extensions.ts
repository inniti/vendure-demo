import gql from "graphql-tag";

const commonTypes = gql`
  type PageBlock {
    type: String!
    fields: JSON!
  }

  type PageTranslation {
    id: ID!
    createdAt: DateTime!
    updatedAt: DateTime!
    languageCode: LanguageCode!
    title: String!
    path: String!
    blocks: [PageBlock!]!
  }

  type Page implements Node {
    id: ID!
    createdAt: DateTime!
    updatedAt: DateTime!
    title: String!
    path: String!
    blocks: [PageBlock!]!
    translations: [PageTranslation!]!
  }
`;

export const adminApiExtensions = gql`
  ${commonTypes}

  type FieldDefinition {
    name: String!
    label: String!
    type: String!
  }

  type BlockDefinition {
    type: String!
    label: String!
    fields: [FieldDefinition!]!
  }

  type PageList implements PaginatedList {
    items: [Page!]!
    totalItems: Int!
  }

  # Generated at run-time by Vendure
  input PageListOptions

  extend type Query {
    page(id: ID!): Page
    pages(options: PageListOptions): PageList!
    blockDefinitions: [BlockDefinition!]!
  }

  input PageBlockInput {
    type: String!
    fields: JSON!
  }

  input UpdatePageTranslationInput {
    id: ID
    languageCode: LanguageCode!
    title: String
    path: String
    blocks: [PageBlockInput!]
  }

  input CreatePageTranslationInput {
    languageCode: LanguageCode!
    title: String!
    path: String!
    blocks: [PageBlockInput!]!
  }

  input CreatePageInput {
    title: String!
    path: String!
    blocks: [PageBlockInput!]!
    translations: [CreatePageTranslationInput!]!
  }

  input UpdatePageInput {
    id: ID!
    title: String
    path: String
    blocks: [PageBlockInput!]
    translations: [UpdatePageTranslationInput!]
  }

  extend type Mutation {
    createPage(input: CreatePageInput!): Page!
    updatePage(input: UpdatePageInput!): Page!
    deletePage(id: ID!): DeletionResponse!
  }
`;

export const shopApiExtensions = gql`
  ${commonTypes}

  extend type Query {
    page(id: ID!): Page
    pageByPath(path: String!): Page
  }
`;
