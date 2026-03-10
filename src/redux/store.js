
import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slice/userSlice';
import cartReducer from './slice/cartSlice';
import productReducer from './slice/productSlice';

// Load user from localStorage for persistence
const userFromStorage = localStorage.getItem('user')
  ? JSON.parse(localStorage.getItem('user'))
  : null;

//  Load cart from localStorage for persistence
const cartFromStorage = localStorage.getItem('cart')
  ? JSON.parse(localStorage.getItem('cart'))
  : [];

export const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
    products: productReducer,
  },
  preloadedState: {
    user: { userInfo: userFromStorage },
    cart: { cartItems: cartFromStorage },
  },
})

export default store