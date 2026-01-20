import { Suspense } from "react";
import { getProductsForHome } from "@/lib/shopify/products";
import { ProductGrid, ProductGridSkeleton } from "@/components/product";
import { ErrorState, EmptyState } from "@/components/error";
import type { Product } from "@/types/product";

export const revalidate = 3600; // 1시간마다 재검증

async function getProducts() {
  try {
    const data = await getProductsForHome(12);
    
    if (!data?.products?.edges) {
      return { products: [], error: null };
    }

    const products: Product[] = data.products.edges.map((edge) => ({
      id: edge.node.id,
      handle: edge.node.handle,
      title: edge.node.title,
      availableForSale: edge.node.availableForSale,
      priceRange: edge.node.priceRange,
      featuredImage: edge.node.featuredImage,
    }));

    return { products, error: null };
  } catch (err) {
    console.error("Failed to fetch products:", err);
    
    // 에러 타입에 따른 메시지 구분
    let errorMessage = "상품을 불러오는 중 문제가 발생했습니다.";
    
    if (err instanceof Error) {
      if (err.message.includes("SHOPIFY")) {
        errorMessage = "Shopify 연결에 실패했습니다. 환경 변수를 확인해주세요.";
      } else if (err.message.includes("fetch")) {
        errorMessage = "네트워크 연결을 확인해주세요.";
      }
    }

    return { products: [], error: errorMessage };
  }
}

export default async function Home() {
  const { products, error } = await getProducts();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Hero Section */}
      <div className="mb-12 space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          All Products
        </h1>
        <p className="mx-auto max-w-[600px] text-muted-foreground">
          Discover our collection of high-quality products
        </p>
      </div>

      {/* Products Grid */}
      {error ? (
        <ErrorState 
          title="상품을 불러올 수 없습니다"
          message={error}
        />
      ) : products.length === 0 ? (
        <EmptyState />
      ) : (
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductGrid products={products} />
        </Suspense>
      )}
    </div>
  );
}
