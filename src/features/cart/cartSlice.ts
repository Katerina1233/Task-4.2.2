import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../../types';

interface CartState {
  items: CartItem[];
  opened: boolean;
}

const initialState: CartState = {
  items: [],
  opened: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ product: CartItem['product']; quantity: number }>
    ) => {
      const { product, quantity } = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);

      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }
    },

    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.items.find((i) => i.product.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },

    openCart: (state) => {
      state.opened = true;
    },

    closeCart: (state) => {
      state.opened = false;
    },
  },
});

export const { addToCart, updateQuantity, openCart, closeCart } =
  cartSlice.actions;

export default cartSlice.reducer;
