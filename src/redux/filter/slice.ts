import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { FilterSliceState, SortObj, SortPropertyEnum } from './types'

const initialState: FilterSliceState = {
  categoryId: Number(localStorage.getItem('category')) || 0,
  currentPage: 1,
  sort: {
    name: 'цене ↑',
    sortProperty: SortPropertyEnum.PRICE_ASC
  }
}

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setCategoryId(state, action: PayloadAction<number>) {
      state.categoryId = action.payload
    },
    setSort(state, action: PayloadAction<SortObj>) {
      state.sort = action.payload
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload
    }
  },
})

export const { setCategoryId, setSort, setCurrentPage } = filterSlice.actions

export default filterSlice.reducer