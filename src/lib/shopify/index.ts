/**
 * Shopify Storefront API 모듈
 * 
 * @example
 * ```typescript
 * import { getAllProducts, getProductByHandle } from '@/lib/shopify';
 * 
 * // 모든 상품 가져오기
 * const { products } = await getAllProducts(10);
 * 
 * // 특정 상품 가져오기
 * const { productByHandle } = await getProductByHandle('product-handle');
 * ```
 */

export { shopifyFetch } from "./client";
export { getAllProducts, getProductByHandle, getProducts } from "./products";
export * from "./types";
export * from "./queries";
