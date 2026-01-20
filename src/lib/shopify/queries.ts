/**
 * Shopify Storefront API GraphQL 쿼리
 */

/**
 * 모든 상품의 상세 정보를 가져오는 쿼리
 * (재고, 가격, 이미지 포함)
 */
export const GET_ALL_PRODUCTS_QUERY = `
  query GetAllProducts($first: Int = 10) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          availableForSale
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }
          featuredImage {
            url
            altText
            width
            height
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
      }
    }
  }
`;

/**
 * 홈페이지용 상품 목록 쿼리 (이미지 포함)
 */
export const GET_PRODUCTS_FOR_HOME_QUERY = `
  query GetProductsForHome($first: Int = 12) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          availableForSale
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          featuredImage {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`;

/**
 * 상품 상세 정보를 가져오는 쿼리
 */
export const GET_PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      handle
      title
      description
      availableForSale
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
        maxVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 10) {
        edges {
          node {
            url
            altText
            width
            height
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

/**
 * 전체 상품 목록을 가져오는 쿼리 (페이지네이션 포함)
 */
export const GET_PRODUCTS_QUERY = `
  query GetProducts($first: Int = 20, $after: String) {
    products(first: $first, after: $after) {
      edges {
        cursor
        node {
          id
          handle
          title
          description
          availableForSale
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            edges {
              node {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        endCursor
        startCursor
      }
    }
  }
`;
