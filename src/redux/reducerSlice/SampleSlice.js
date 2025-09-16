import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  login: false,
  fTimeU: true,
  partyName: '',
  remarks: '',
  mobileNo: '',
  cartAllDetails: [],
};

const CountSlice = createSlice({
  name: 'countSlice',
  initialState,
  reducers: {
    loginStatus: (state, action) => {
      state.login = action.payload;
    },
    firsttimeUser: (state, action) => {
      state.fTimeU = action.payload;
    },
    addPartyName: (state, {payload}) => {
      state.partyName = payload;
    },
    addMobileNo: (state, {payload}) => {
      state.mobileNo = payload;
    },
    addRemarks: (state, {payload}) => {
      state.remarkData = payload;
    },
    addCartData: (state, {payload}) => {
      state.cartAllDetails = payload;
    },
  },
});

export const {
  loginStatus,
  firsttimeUser,
  addPartyName,
  addRemarks,
  addMobileNo,
  addCartData,
} = CountSlice.actions;

export default CountSlice.reducer;
