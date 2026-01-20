export default function ProductLoading() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        {/* Image Skeleton */}
        <div className="w-full space-y-4">
          <div className="aspect-square w-full animate-pulse rounded-lg bg-muted" />
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square animate-pulse rounded-md bg-muted" />
            ))}
          </div>
        </div>

        {/* Info Skeleton */}
        <div className="flex flex-col gap-6">
          <div className="space-y-3">
            <div className="h-10 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-8 w-1/4 animate-pulse rounded bg-muted" />
          </div>
          
          <div className="space-y-2">
            <div className="h-10 w-full animate-pulse rounded bg-muted" />
            <div className="h-10 w-full animate-pulse rounded bg-muted" />
          </div>

          <div className="h-12 w-full animate-pulse rounded bg-muted" />

          <div className="space-y-2 border-t pt-6">
            <div className="h-6 w-1/4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}
