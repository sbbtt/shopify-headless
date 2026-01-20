import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 가격을 포맷팅하는 함수
 * @param amount - 가격 (문자열 또는 숫자)
 * @param currencyCode - 통화 코드 (예: "USD", "KRW")
 * @returns 포맷팅된 가격 문자열
 */
export function formatPrice(
  amount: string | number,
  currencyCode: string = "USD"
): string {
  const numericAmount = typeof amount === "string" ? parseFloat(amount) : amount;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: currencyCode === "KRW" ? 0 : 2,
  }).format(numericAmount);
}
