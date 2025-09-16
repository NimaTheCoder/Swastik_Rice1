import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
};

const CartSlice = createSlice({
  name: 'CartSlice',
  initialState,
  reducers: {
    addCart: (state, action) => {
      state.cartItems = [...state.cartItems, action.payload];
    },
    editCart: (state, action) => {
      state.cartItems.forEach((el, index) => {
        if (index === action.payload.id) {
          el.quantity =
            action.payload.length === 0 ? [''] : [action.payload.text];
        }
      });
    },
    removeCart: (state, {payload}) => {
      const removeItem = state.cartItems.filter(
        (items, index) => index !== payload,
      );
      state.cartItems = removeItem;
    },
    removeAllItem: (state, {payload}) => {
      state.cartItems = [];
    },
  },
});

export const {addCart, editCart, removeCart, removeAllItem} = CartSlice.actions;

export default CartSlice.reducer;
