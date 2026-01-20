import { ProductGridSkeleton } from "@/components/product";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Hero Section Skeleton */}
      <div className="mb-12 space-y-4 text-center">
        <div className="mx-auto h-10 w-64 animate-pulse rounded bg-muted" />
        <div className="mx-auto h-6 w-96 animate-pulse rounded bg-muted" />
      </div>

      {/* Products Grid Skeleton */}
      <ProductGridSkeleton />
    </div>
  );
}
