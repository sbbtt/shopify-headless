/**
 * Shopify Storefront API Client
 */

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

const endpoint = `https://${domain}/api/2024-01/graphql.json`;

type ShopifyFetchOptions = {
  query: string;
  variables?: Record<string, any>;
};

type ShopifyResponse<T> = {
  data: T;
  errors?: Array<{
    message: string;
    locations?: Array<{ line: number; column: number }>;
    path?: string[];
  }>;
};

/**
 * Shopify Storefront API와 통신하는 fetch 함수
 * @param query - GraphQL 쿼리 문자열
 * @param variables - 쿼리 변수 객체 (선택)
 * @returns Promise<T> - 응답 데이터
 */
export async function shopifyFetch<T>({
  query,
  variables = {},
}: ShopifyFetchOptions): Promise<T> {
  // 환경 변수 검증
  if (!domain) {
    throw new Error(
      "NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN 환경 변수가 설정되지 않았습니다."
    );
  }

  if (!storefrontAccessToken) {
    throw new Error(
      "SHOPIFY_STOREFRONT_ACCESS_TOKEN 환경 변수가 설정되지 않았습니다."
    );
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Shopify API 요청 실패: ${response.status} ${response.statusText}`
      );
    }

    const json: ShopifyResponse<T> = await response.json();

    // GraphQL 에러 처리
    if (json.errors) {
      const errorMessages = json.errors.map((error) => error.message).join(", ");
      throw new Error(`GraphQL 에러: ${errorMessages}`);
    }

    return json.data;
  } catch (error) {
    console.error("Shopify API 요청 중 오류 발생:", error);
    
    if (error instanceof Error) {
      throw error;
    }
    
    throw new Error("알 수 없는 오류가 발생했습니다.");
  }
}
