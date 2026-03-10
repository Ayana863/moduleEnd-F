
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload
      const exist = state.cartItems.find(x => x._id === item._id)
      if (!exist) {
        state.cartItems.push(item)
      } else {
        // Update quantity if item already exists
        exist.quantity += item.quantity
      }
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(x => x._id !== action.payload)
    },
    clearCart: (state) => {
      state.cartItems = []
    },
    updateQuantity: (state, action) => {
      const { _id, quantity } = action.payload
      const item = state.cartItems.find(x => x._id === _id)
      if (item) {
        item.quantity = quantity
      }
    },
  },
})

export const { addToCart, removeFromCart, clearCart, updateQuantity } = cartSlice.actions
export default cartSlice.reducer