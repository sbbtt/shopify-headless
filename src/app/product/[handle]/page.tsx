import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductByHandle } from "@/lib/shopify/products";
import { ProductGallery } from "@/components/product/ProductGallery";
import { VariantSelector } from "@/components/product/VariantSelector";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { formatPrice } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

// SEO: Generate Metadata
export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  
  try {
    const { productByHandle } = await getProductByHandle(handle);
    
    if (!productByHandle) {
      return {
        title: "Product Not Found",
      };
    }

    return {
      title: productByHandle.title,
      description: productByHandle.description || `Buy ${productByHandle.title}`,
      openGraph: {
        title: productByHandle.title,
        description: productByHandle.description || undefined,
        images: productByHandle.images.edges[0]
          ? [productByHandle.images.edges[0].node.url]
          : [],
      },
    };
  } catch (error) {
    return {
      title: "Product",
    };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  
  let product;
  
  try {
    const data = await getProductByHandle(handle);
    product = data.productByHandle;
  } catch (error) {
    console.error("Failed to fetch product:", error);
    notFound();
  }

  if (!product) {
    notFound();
  }

  const images = product.images.edges.map((edge) => edge.node);
  const variants = product.variants.edges.map((edge) => edge.node);
  const price = product.priceRange.minVariantPrice;
  const maxPrice = product.priceRange.maxVariantPrice;
  const hasPriceRange = price.amount !== maxPrice.amount;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        {/* Left: Image Gallery */}
        <div className="w-full">
          <ProductGallery images={images} title={product.title} />
        </div>

        {/* Right: Product Info (Sticky on desktop) */}
        <div className="flex flex-col gap-6 md:sticky md:top-24 md:h-fit">
          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              {product.title}
            </h1>
            
            {/* Price */}
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold">
                {formatPrice(price.amount, price.currencyCode)}
              </p>
              {hasPriceRange && (
                <span className="text-sm text-muted-foreground">
                  - {formatPrice(maxPrice.amount, maxPrice.currencyCode)}
                </span>
              )}
            </div>

            {/* Availability Badge */}
            {!product.availableForSale && (
              <div className="inline-flex items-center rounded-full bg-destructive/10 px-3 py-1 text-sm font-medium text-destructive">
                Out of Stock
              </div>
            )}
          </div>

          {/* Variant Selector */}
          <VariantSelector variants={variants} />

          {/* Add to Cart Button */}
          <AddToCartButton
            product={{
              id: product.id,
              handle: product.handle,
              title: product.title,
              availableForSale: product.availableForSale,
              price: price,
              image: images[0]
                ? { url: images[0].url, altText: images[0].altText }
                : undefined,
            }}
          />

          {/* Description */}
          {product.description && (
            <div className="space-y-2 border-t pt-6">
              <h2 className="text-lg font-semibold">Description</h2>
              <div
                className="prose prose-sm max-w-none text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )}

          {/* Additional Info */}
          <div className="space-y-4 border-t pt-6 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Product ID</span>
              <span className="font-mono text-xs">{product.id.split("/").pop()}</span>
            </div>
            <div className="flex justify-between">
              <span>Availability</span>
              <span className={product.availableForSale ? "text-green-600" : "text-destructive"}>
                {product.availableForSale ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
