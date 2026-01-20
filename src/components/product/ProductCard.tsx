"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { handle, title, priceRange, featuredImage, availableForSale } = product;
  const price = priceRange.minVariantPrice;
  
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const hasValidImage = featuredImage?.url && !isError;

  return (
    <Link
      href={`/product/${handle}`}
      className="group relative block overflow-hidden rounded-lg border bg-card text-card-foreground transition-all hover:shadow-lg"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        {hasValidImage ? (
          <>
            {/* Loading Skeleton */}
            {isLoading && (
              <div className="absolute inset-0 animate-pulse bg-muted" />
            )}
            
            {/* Image */}
            <Image
              src={featuredImage.url}
              alt={featuredImage.altText || title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              onLoad={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false);
                setIsError(true);
              }}
              priority={false}
            />
          </>
        ) : (
          // Placeholder for missing or broken images
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-muted">
            <ImageOff className="h-10 w-10 text-muted-foreground/40" />
            <span className="text-xs text-muted-foreground/60">No Image</span>
          </div>
        )}

        {/* Availability Badge */}
        {availableForSale === false && (
          <div className="absolute right-2 top-2 rounded-full bg-destructive/90 px-3 py-1 text-xs font-medium text-destructive-foreground">
            Sold Out
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="space-y-1.5">
          <h3 className="line-clamp-2 text-sm font-medium leading-snug tracking-tight group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <div className="flex items-baseline gap-2">
            <p className="text-base font-semibold">
              {formatPrice(price.amount, price.currencyCode)}
            </p>
            {parseFloat(price.amount) === 0 && (
              <span className="text-xs text-muted-foreground">Free</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
