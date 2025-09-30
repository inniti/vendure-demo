import { graphql } from "@/gql";

export const pageDetailDocument = graphql(`
  query GetPageDetail($id: ID!) {
    page(id: $id) {
      id
      createdAt
      updatedAt
      title
      path
      blocks {
        type
        fields
      }
      customFields
      translations {
        languageCode
        title
        path
        blocks {
          type
          fields
        }
      }
    }
  }
`);

export const createPageDocument = graphql(`
  mutation CreatePage($input: CreatePageInput!) {
    createPage(input: $input) {
      id
    }
  }
`);

export const updatePageDocument = graphql(`
  mutation UpdatePage($input: UpdatePageInput!) {
    updatePage(input: $input) {
      id
    }
  }
`);

export const getPagesList = graphql(`
  query GetPages($options: PageListOptions) {
    pages(options: $options) {
      items {
        id
        title
        path
      }
    }
  }
`);

export const deletePageDocument = graphql(`
  mutation DeletePage($id: ID!) {
    deletePage(id: $id) {
      result
    }
  }
`);

export const getBlockDefinitions = graphql(`
  query GetBlockDefinitions {
    blockDefinitions {
      type
      label
      fields {
        name
        label
        type
      }
    }
  }
`);
