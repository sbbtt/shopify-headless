/**
 * 장바구니 관련 타입 정의
 */

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  title: string;
  handle: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  quantity: number;
  image?: {
    url: string;
    altText: string | null;
  };
  availableForSale: boolean;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
}

export interface CartActions {
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  onOpen: () => void;
  onClose: () => void;
  toggle: () => void;
}

export type CartStore = CartState & CartActions & {
  getCartTotal: () => number;
};
