/**
 * 상품 관련 타입 정의 (UI용 간소화 버전)
 */

export interface Product {
  id: string;
  handle: string;
  title: string;
  description?: string;
  availableForSale?: boolean;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  featuredImage?: {
    url: string;
    altText?: string;
    width?: number;
    height?: number;
  };
}
