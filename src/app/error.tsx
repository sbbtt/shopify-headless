"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-200px)] items-center justify-center px-4">
      <div className="flex flex-col items-center space-y-6 text-center">
        <div className="rounded-full bg-destructive/10 p-4">
          <AlertCircle className="h-16 w-16 text-destructive" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">문제가 발생했습니다</h2>
          <p className="max-w-md text-muted-foreground">
            페이지를 표시하는 중 오류가 발생했습니다.
          </p>
          {error.message && (
            <p className="text-sm text-muted-foreground/80 font-mono">
              {error.message}
            </p>
          )}
        </div>

        <div className="flex gap-4">
          <Button onClick={reset} variant="default">
            다시 시도
          </Button>
          <Button onClick={() => (window.location.href = "/")} variant="outline">
            홈으로 이동
          </Button>
        </div>
      </div>
    </div>
  );
}
