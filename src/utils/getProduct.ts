import { CarttItem } from "../redux/cart/types";
import { calcTotalPrice } from "./calcTotalPrice";

export const getProducts = () => {
  const data = localStorage.getItem('cart')
  const items = data ? JSON.parse(data) : [];
  const totalPrice = calcTotalPrice(items)

  return {
    items: items as CarttItem[],
    totalPrice,
  }
}