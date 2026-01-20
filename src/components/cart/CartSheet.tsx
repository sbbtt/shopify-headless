"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CartItem } from "./CartItem";
import { formatPrice } from "@/lib/utils";

export function CartSheet() {
  const { isOpen, onClose, items, getCartTotal } = useCartStore();

  const total = getCartTotal();
  const isEmpty = items.length === 0;
  
  // 첫 번째 상품의 통화 코드 사용 (모든 상품이 같은 통화라고 가정)
  const currencyCode = items[0]?.price.currencyCode || "USD";

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader className="space-y-2.5 pr-6">
          <SheetTitle>My Cart ({items.length})</SheetTitle>
        </SheetHeader>

        {/* Empty State */}
        {isEmpty ? (
          <div className="flex flex-1 flex-col items-center justify-center space-y-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold">Your cart is empty</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Add items to get started
              </p>
            </div>
            <Button onClick={onClose} asChild>
              <Link href="/">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-auto py-4">
              <div className="space-y-0">
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </div>

            {/* Footer */}
            <SheetFooter className="flex-col gap-4">
              <div className="space-y-1.5 border-t pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">
                    {formatPrice(total.toString(), currencyCode)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Taxes</span>
                  <span className="font-medium">Calculated at checkout</span>
                </div>
                <div className="flex items-center justify-between border-t pt-2 text-base font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(total.toString(), currencyCode)}</span>
                </div>
              </div>

              <Button size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
