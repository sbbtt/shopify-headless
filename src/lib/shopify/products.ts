/**
 * Shopify 상품 관련 API 함수
 */

import { shopifyFetch } from "./client";
import {
  GET_ALL_PRODUCTS_QUERY,
  GET_PRODUCTS_FOR_HOME_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_PRODUCTS_QUERY,
} from "./queries";
import type { GetProductsResponse, GetProductByHandleResponse } from "./types";

/**
 * 모든 상품의 핸들과 제목을 가져오는 함수 (테스트용)
 * @param first - 가져올 상품 개수 (기본값: 10)
 * @returns Promise<GetProductsResponse>
 */
export async function getAllProducts(
  first: number = 10
): Promise<GetProductsResponse> {
  return shopifyFetch<GetProductsResponse>({
    query: GET_ALL_PRODUCTS_QUERY,
    variables: { first },
  });
}

/**
 * 홈페이지용 상품 목록 가져오기 (이미지 포함)
 * @param first - 가져올 상품 개수 (기본값: 12)
 * @returns Promise<GetProductsResponse>
 */
export async function getProductsForHome(
  first: number = 12
): Promise<GetProductsResponse> {
  return shopifyFetch<GetProductsResponse>({
    query: GET_PRODUCTS_FOR_HOME_QUERY,
    variables: { first },
  });
}

/**
 * 핸들로 특정 상품의 상세 정보를 가져오는 함수
 * @param handle - 상품 핸들
 * @returns Promise<GetProductByHandleResponse>
 */
export async function getProductByHandle(
  handle: string
): Promise<GetProductByHandleResponse> {
  return shopifyFetch<GetProductByHandleResponse>({
    query: GET_PRODUCT_BY_HANDLE_QUERY,
    variables: { handle },
  });
}

/**
 * 전체 상품 목록을 가져오는 함수 (페이지네이션 포함)
 * @param first - 가져올 상품 개수 (기본값: 20)
 * @param after - 커서 (페이지네이션)
 * @returns Promise<GetProductsResponse>
 */
export async function getProducts(
  first: number = 20,
  after?: string
): Promise<GetProductsResponse> {
  return shopifyFetch<GetProductsResponse>({
    query: GET_PRODUCTS_QUERY,
    variables: { first, after },
  });
}
