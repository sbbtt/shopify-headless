import { Package } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  message?: string;
}

export function EmptyState({
  title = "상품이 없습니다",
  message = "아직 등록된 상품이 없습니다. 곧 새로운 상품을 만나보세요!",
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4">
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="rounded-full bg-muted p-6">
          <Package className="h-12 w-12 text-muted-foreground" />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
        </div>
      </div>
    </div>
  );
}
