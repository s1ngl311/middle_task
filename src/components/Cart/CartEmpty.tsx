import React from 'react';
import styles from './Cart.module.css';
import { useSelector } from 'react-redux';
import { selectCart } from '../../redux/cart/selectors';
import { CartProps } from './Cart';

export type CartEProps = {
  onClickOpen: () => void;
}

const CartEmpty: React.FC<CartEProps> = ({ onClickOpen }) => {
  const { open } = useSelector(selectCart);

  return (
    <div className={open ? styles.cart_side_bar + ' ' + styles.open : styles.cart_side_bar}>
      <span className={styles.close_btn} onClick={() => onClickOpen()}>
        X
      </span>
      <div className={styles.cart_top}>
        <h2>
          Корзина пустая <span>😕</span>
        </h2>
        <p>
          Вероятней всего, вы не добавили в неё товары.
          <br />
          Для того, чтобы добавить товары, перейди на главную страницу.
        </p>
      </div>
    </div>
  );
};

export default CartEmpty;
