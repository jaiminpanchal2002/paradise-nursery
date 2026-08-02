import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice.jsx';

// The Redux store holds the shopping cart state for the whole app.
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
