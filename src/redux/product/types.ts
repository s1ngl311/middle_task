export enum Status {
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}

export type ProductItem = {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
  types: string;
}

export interface ProductSliceState {
  items: ProductItem[];
  status: Status;
}

export type FetchProductsParams = {
  currentPage: string;
  type: string;
  sortBy: string;
}