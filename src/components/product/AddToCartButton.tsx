"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/useCartStore";
import type { CartItem } from "@/types/cart";

interface AddToCartButtonProps {
  product: {
    id: string;
    handle: string;
    title: string;
    availableForSale: boolean;
    price: {
      amount: string;
      currencyCode: string;
    };
    image?: {
      url: string;
      altText: string | null;
    };
  };
  variantId?: string;
}

export function AddToCartButton({ product, variantId }: AddToCartButtonProps) {
  const [isAdded, setIsAdded] = useState(false);
  const { addItem, onOpen } = useCartStore();

  const handleAddToCart = () => {
    const cartItem: Omit<CartItem, "quantity"> = {
      id: variantId || product.id,
      productId: product.id,
      variantId,
      title: product.title,
      handle: product.handle,
      price: product.price,
      image: product.image,
      availableForSale: product.availableForSale,
    };

    addItem(cartItem);
    onOpen();
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  if (!product.availableForSale) {
    return (
      <Button size="lg" className="w-full" disabled>
        Sold Out
      </Button>
    );
  }

  return (
    <Button
      size="lg"
      className="w-full gap-2"
      onClick={handleAddToCart}
      variant={isAdded ? "secondary" : "default"}
    >
      {isAdded ? (
        <>
          <Check className="h-5 w-5" />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingCart className="h-5 w-5" />
          Add to Cart
        </>
      )}
    </Button>
  );
}
