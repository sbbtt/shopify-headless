"use client";

import { Button } from "@/components/ui/button";

interface Variant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: {
    amount: string;
    currencyCode: string;
  };
}

interface VariantSelectorProps {
  variants: Variant[];
  selectedVariantId?: string;
  onVariantChange?: (variantId: string) => void;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onVariantChange,
}: VariantSelectorProps) {
  if (!variants || variants.length <= 1) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium mb-3">Select Option</h3>
        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => (
            <Button
              key={variant.id}
              variant={selectedVariantId === variant.id ? "default" : "outline"}
              size="sm"
              disabled={!variant.availableForSale}
              onClick={() => onVariantChange?.(variant.id)}
              className="min-w-[80px]"
            >
              {variant.title}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
