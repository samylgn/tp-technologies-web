import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    cart: []
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token || null;
    },
    logoutSuccess: (state) => {
      state.user = null;
      state.token = null;
      state.cart = [];
    },
    addToCart: (state, action) => {
      if (!state.cart.find((item) => item.id === action.payload.id)) {
        state.cart.push(action.payload);
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.cart = [];
    }
  }
});

export const { loginSuccess, logoutSuccess, addToCart, removeFromCart, clearCart } = authSlice.actions;
export default authSlice.reducer;
