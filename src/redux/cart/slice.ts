import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { getProducts } from '../../utils/getProduct'
import { calcTotalPrice } from '../../utils/calcTotalPrice';
import { CarttItem, ProductSliceState } from './types';

const { items, totalPrice } = getProducts();

const initialState: ProductSliceState = {
  open: false,
  items: items,
  totalPrice: totalPrice
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setOpen(state, action: PayloadAction<boolean>) {
      state.open = action.payload
    },
    addItem(state, action: PayloadAction<CarttItem>) {
      const findItem = state.items.find((obj) => obj.id === action.payload.id);
      if(findItem) {
        findItem.count++;
      } else {
        state.items.push({
          ...action.payload,
          count: 1,
        });
      }
      state.totalPrice = calcTotalPrice(state.items)
    },
    minusItem(state, action: PayloadAction<string>) {
      const findItem = state.items.find((obj) => obj.id === action.payload);

      if(findItem) {
        findItem.count--;
        state.totalPrice -= findItem.price;
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      const findItem = state.items.find((obj) => obj.id === action.payload);
      state.items = state.items.filter((obj) => obj.id !== action.payload);
      if(findItem) {
        state.totalPrice -= findItem.price * findItem.count;
      }
    },
    clearItems(state) {
      state.totalPrice = 0;
      state.items = [];
    }
  },
})

export const { setOpen, addItem, removeItem, minusItem, clearItems } = cartSlice.actions

export default cartSlice.reducer