import { CarttItem } from "../redux/cart/types"

export const calcTotalPrice = (items: CarttItem[]) => {
  return items.reduce((sum, item) => sum + (item.price * item.count), 0)
}