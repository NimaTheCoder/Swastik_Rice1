import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  partyDetails: null,
  allPendingDesign: [],
  allPacking: [],

  packID: null,
  isEdit: false,
};

const packingSlice = createSlice({
  name: 'packingSlice',
  initialState,
  reducers: {
    addPartyDetails: (state, action) => {
      state.partyDetails = action.payload;
    },
    removePartyDetails: (state, action) => {
      state.partyDetails = null;
    },
    addAllPacking: (state, action) => {
      console.log('action.payload', action.payload);
      if (state.allPacking.length === 0) {
        state.allPacking.push({
          Carton: 1,
          Products: [action.payload?.data],
        });
      } else if (action.payload?.carton === 'plus') {
        const newCartonNumber = state.allPacking.length + 1;
        state.allPacking.push({
          Carton: newCartonNumber,
          Products: [action.payload?.data],
        });
      } else {
        const existingCartonIndex = state.allPacking.findIndex(carton =>
          carton.Products.some(
            product => product.id === action.payload?.data?.id,
          ),
        );

        if (existingCartonIndex !== -1) {
          state.allPacking[existingCartonIndex].Products = state.allPacking[
            existingCartonIndex
          ].Products.map(product =>
            product.id === action.payload?.data?.id
              ? action.payload?.data
              : product,
          );
        } else {
          const lastCarton = state.allPacking[state.allPacking.length - 1];
          const productExistsInLastCarton = lastCarton.Products.some(
            product => product.id === action.payload?.data?.id,
          );

          if (productExistsInLastCarton) {
            lastCarton.Products = lastCarton.Products.map(product =>
              product.id === action.payload?.data?.id
                ? action.payload?.data // Update the product
                : product,
            );
          } else {
            const specifiedCartonIndex = state.allPacking.findIndex(
              carton => carton.Carton === action.payload?.cartonNo,
            );

            if (specifiedCartonIndex !== -1) {
              state.allPacking[specifiedCartonIndex].Products.push(
                action.payload?.data,
              );
            } else {
              lastCarton.Products.push(action.payload?.data);
            }
          }
        }
      }
    },
    addEditPacking: (state, {payload}) => {
      state.allPacking = payload?.packingData;
    },
    removePacking: (state, {payload}) => {
      console.log('payload', payload);
      // state.allPacking = state.allPacking.map(carton => {
      //   return {
      //     ...carton,
      //     Products: carton.Products.filter(product => product.id !== payload),
      //   };
      // });

      state.allPacking = state.allPacking
        .map(carton => ({
          ...carton,
          Products: carton.Products.filter(product => product.id !== payload),
        }))
        .filter(carton => carton.Products.length > 0); // Remove cartons with no products
    },

    removeALlPacking: (state, {payload}) => {
      state.allPacking = [];
      state.allPendingDesign = [];
    },

    addAllPendingDesign: (state, {payload}) => {
      state.allPendingDesign = payload;
    },

    isEditModeOrNot: (state, {payload}) => {
      state.packID = payload.packID;
      state.isEdit = payload.isEdit;
    },
  },
});

export const {
  addPartyDetails,
  removePartyDetails,
  addAllPacking,
  removePacking,
  removeALlPacking,
  addAllPendingDesign,
  addEditPacking,
  isEditModeOrNot,
} = packingSlice.actions;

export default packingSlice.reducer;
