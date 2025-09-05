import React from 'react';
import style from './Cart.module.css';
import { useDispatch } from 'react-redux';
import { addItem, minusItem, removeItem } from '../../redux/cart/slice';
import { CarttItem } from '../../redux/cart/types';

type CartItemProps = {
  id: string;
  price: number;
  title: string;
  imageUrl: string;
  count: number;
  type: string;
}

const CartItem: React.FC<CartItemProps> = React.memo(({ id, price, title, imageUrl, count, type }) => {
  const dispatch = useDispatch();

  const onClickPlus = () => {
    dispatch(addItem({id} as CarttItem));
  };

  const onClickMinus = () => {
    dispatch(minusItem(id));
  };

  const onClickRemove = () => {
    if (window.confirm('Вы действительно хотите удалить?')) {
      dispatch(removeItem(id));
    }
  };

  return (
    <div className={style.cart_item}>
      <div className={style.cart_item_img}>
        <img className={style.image} src={imageUrl} alt={`${type} product`} />
        <h3 className={style.cart_item_title}>{title}</h3>
      </div>
      <div className={style.item_count}>
        <button
          className={style.button_count + ' ' + style.button_minus}
          disabled={count === 1}
          onClick={onClickMinus}
        >
          -
        </button>
        <b>{count}</b>
        <button onClick={onClickPlus} className={style.button_count + ' ' + style.plus}>
          +
        </button>
      </div>
      <div className={style.cart_item_price}>
        <b>{price * count} ш.</b>
      </div>
      <div className={style.cart_item_remove}>
        <button onClick={onClickRemove}>Удалить</button>
      </div>
    </div>
  );
});

export default CartItem;
