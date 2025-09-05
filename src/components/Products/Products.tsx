import React from 'react';
import styles from './Products.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { selectFilter } from '../../redux/filter/selectors';
import { addItem } from '../../redux/cart/slice';
import { selectCartItemById } from '../../redux/cart/selectors';

export type ProductsProps = {
  id: string;
  imageUrl: string;
  title: string;
  price: number;
  type: string;
}

const Products: React.FC<ProductsProps> = React.memo(({ id, imageUrl, title, price, type }) => {
  const { categoryId } = useSelector(selectFilter);
  const { count } = useSelector(selectCartItemById(id)) || { count: 0 };

  const dispatch = useDispatch();

  const onClickAddProduct = () => {
    const item = {
      id,
      title,
      price,
      imageUrl,
      type,
      count: 0,
    };
    dispatch(addItem(item));
  };

  return (
    <div className={styles.wrapper}>
      <div className={categoryId == 0 ? styles['product_item'] : styles['product_item_type']}>
        <img
          src={imageUrl}
          className={categoryId == 0 ? styles['product_img'] : styles['product_img_type']}
          alt=""
        />
        <div className={styles.product_bottom}>
          <h4 className={categoryId == 0 ? styles['title'] : styles['title_type']}>{title}</h4>
          <p className={categoryId == 0 ? styles['price'] : styles['price_type']}>
            <span className={styles.price_span}>{price}</span> шейкелей
          </p>
          <button onClick={() => onClickAddProduct()} className={styles.button}>
            Добавить {count > 0 ? <span className={styles.btn_total_count}>{count}</span> : ''}
          </button>
        </div>
      </div>
    </div>
  );
});
export default Products;
