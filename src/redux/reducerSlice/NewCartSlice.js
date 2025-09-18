// import {createSlice} from '@reduxjs/toolkit';

// const initialState = {
//   cartItems: [],
// };

// const NewCartSlice = createSlice({
//   name: 'cart',
//   initialState,
//   reducers: {
//     addToCart: (state, action) => {
//       console.log("Payload received in addToCart:", action.payload);
//       // check if item already exists
//       const existing = state.cartItems.find(
//         item => item.id === action.payload.id,
//       );
//       if (existing) {   
//         existing.quantity += 1; // increase quantity if same item added
//       } else {
//         state.cartItems.push({...action.payload, quantity: 1});
//       }
//     },
//     removeFromCart: (state, action) => {
//       state.cartItems = state.cartItems.filter(
//         item => item.id !== action.payload,
//       );
//     },
//     clearCart: state => {
//       state.cartItems = [];
//     },
//   },
// });

// export const {addToCart, removeFromCart, clearCart} = NewCartSlice.actions;
// export default NewCartSlice.reducer;


import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
};

const NewCartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.cartItems.find(
        item => item.id === action.payload.id
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      const existing = state.cartItems.find(
        item => item.id === action.payload.id
      );
      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          state.cartItems = state.cartItems.filter(
            item => item.id !== action.payload.id
          );
        }
      }
    },
    clearCart: state => {
      state.cartItems = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = NewCartSlice.actions;
export default NewCartSlice.reducer;
