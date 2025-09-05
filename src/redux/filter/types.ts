export type SortObj = {
  name: string;
  sortProperty: SortPropertyEnum;
}

export enum SortPropertyEnum {
  TITLE_DESC = 'title',
  TITLE_ASC = '-title',
  PRICE_DESC = 'price',
  PRICE_ASC = '-price',
}

export interface FilterSliceState {
  categoryId: number;
  currentPage: number;
  sort: SortObj;
}