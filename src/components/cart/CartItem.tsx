"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import type { CartItem as CartItemType } from "@/types/cart";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  const itemTotal = parseFloat(item.price.amount) * item.quantity;

  return (
    <div className="flex gap-4 py-4 border-b last:border-0">
      {/* Image */}
      <Link
        href={`/product/${item.handle}`}
        className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border bg-muted"
      >
        {item.image ? (
          <Image
            src={item.image.url}
            alt={item.image.altText || item.title}
            fill
            sizes="96px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
            No Image
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex justify-between gap-4">
          <div>
            <Link
              href={`/product/${item.handle}`}
              className="font-medium hover:underline line-clamp-2"
            >
              {item.title}
            </Link>
            <p className="text-sm text-muted-foreground">
              {formatPrice(item.price.amount, item.price.currencyCode)}
            </p>
          </div>
          
          {/* Remove Button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0"
            onClick={() => removeItem(item.id)}
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Remove item</span>
          </Button>
        </div>

        {/* Quantity Controls & Total */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <Minus className="h-3 w-3" />
            </Button>
            
            <span className="w-8 text-center text-sm font-medium">
              {item.quantity}
            </span>
            
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <p className="font-semibold">
            {formatPrice(itemTotal.toString(), item.price.currencyCode)}
          </p>
        </div>
      </div>
    </div>
  );
}
