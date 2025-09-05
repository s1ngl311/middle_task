import { RootState } from '../store.ts'

export const selectProductsData = (state: RootState) => state.products
