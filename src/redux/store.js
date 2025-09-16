import {configureStore} from '@reduxjs/toolkit';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {combineReducers, createStore} from 'redux';
import {persistStore, persistReducer} from 'redux-persist';

import SampleSlice from './reducerSlice/SampleSlice';
import CartSlice from './reducerSlice/CartSlice';
import packingSlice from './reducerSlice/PackingSlice';
import NewCartSlice from './reducerSlice/NewCartSlice';


const reducers = combineReducers({
  count: SampleSlice,
  cartsItems: CartSlice,
  packing: packingSlice,
  cart: NewCartSlice,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const persistedReducer = persistReducer(persistConfig, reducers);
export const store = createStore(persistedReducer);
export const persistor = persistStore(store);
