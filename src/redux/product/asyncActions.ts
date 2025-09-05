import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { FetchProductsParams, ProductItem } from "./types";

export const fetchProducts = createAsyncThunk(
  'products/fetchByIdStatus',
  async(params: FetchProductsParams) => {
  const { currentPage, type,sortBy } = params;
  
  const { data } = await axios.get(`http://localhost:3000/products?_page=${currentPage}&_per_page=${type == '' ? 6 : 3}&type=${type}&_sort=${sortBy}`);

    return data.data
  }
)

