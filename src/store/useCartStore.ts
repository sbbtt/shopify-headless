import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, CartStore } from "@/types/cart";

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      // State
      items: [],
      isOpen: false,
      totalItems: 0,

      // Actions
      addItem: (newItem) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.id === newItem.id
          );

          let newItems;
          if (existingItem) {
            // 이미 장바구니에 있으면 수량만 증가
            newItems = state.items.map((item) =>
              item.id === newItem.id
                ? { ...item, quantity: item.quantity + (newItem.quantity || 1) }
                : item
            );
          } else {
            // 새 상품 추가
            newItems = [
              ...state.items,
              { ...newItem, quantity: newItem.quantity || 1 },
            ];
          }

          const totalItems = newItems.reduce(
            (total, item) => total + item.quantity,
            0
          );

          return { items: newItems, totalItems };
        });
      },

      removeItem: (id) => {
        set((state) => {
          const newItems = state.items.filter((item) => item.id !== id);
          const totalItems = newItems.reduce(
            (total, item) => total + item.quantity,
            0
          );
          return { items: newItems, totalItems };
        });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set((state) => {
          const newItems = state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          );
          const totalItems = newItems.reduce(
            (total, item) => total + item.quantity,
            0
          );
          return { items: newItems, totalItems };
        });
      },

      clearCart: () => {
        set({ items: [], totalItems: 0 });
      },

      getCartTotal: () => {
        return get().items.reduce((total, item) => {
          return total + parseFloat(item.price.amount) * item.quantity;
        }, 0);
      },

      // Sheet controls
      onOpen: () => set({ isOpen: true }),
      onClose: () => set({ isOpen: false }),
      toggle: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        items: state.items,
        totalItems: state.totalItems,
      }), // isOpen은 저장하지 않음
    }
  )
);
