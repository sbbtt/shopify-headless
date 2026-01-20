"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "문제가 발생했습니다",
  message = "데이터를 불러오는 중 오류가 발생했습니다.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center space-y-6 px-4">
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="rounded-full bg-destructive/10 p-4">
          <AlertCircle className="h-10 w-10 text-destructive" />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
        </div>

        {onRetry && (
          <Button onClick={onRetry} variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            다시 시도
          </Button>
        )}
      </div>

      <div className="mt-4 space-y-2 text-center text-sm text-muted-foreground">
        <p>문제가 지속되면 다음을 확인해주세요:</p>
        <ul className="space-y-1 text-xs">
          <li>• 인터넷 연결 상태</li>
          <li>• Shopify Store 설정</li>
          <li>• 환경 변수 설정 (.env.local)</li>
        </ul>
      </div>
    </div>
  );
}
