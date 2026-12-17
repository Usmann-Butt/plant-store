import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import toastReducer from './toastSlice';

// read the saved cart when the app starts
function loadCart() {
  try {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: { cart: cartReducer, toast: toastReducer },
  preloadedState: { cart: loadCart() },
});

// save the cart every time it changes
store.subscribe(() => {
  try {
    localStorage.setItem('cart', JSON.stringify(store.getState().cart));
  } catch {
    // ignore errors, the cart just won't be saved
  }
});