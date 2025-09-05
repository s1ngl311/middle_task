export type CarttItem = {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  count: number;
  type: string;
}

export interface ProductSliceState {
  open: boolean;
  items: CarttItem[];
  totalPrice: number;
}