import React, { useEffect, useRef, useState } from 'react';
import styles from './Category.module.css';
const categories = ['Все', 'Еда', 'Одежда', 'Электроника'];

type CategoriesProps = {
  categoryId: number;
  onClickCategory: (i: number) => void;
}

const Categories: React.FC<CategoriesProps> = React.memo(({ categoryId, onClickCategory }) => {

  localStorage.setItem('category', String(categoryId))

  return (
    <nav className={styles.nav_block}>
      <ul className={styles.nav_list}>
        {categories.map((category, index) => (
          <li
            key={index}
            className={
              categoryId === index ? styles.nav_item + ' ' + styles.active : styles.nav_item
            }
            onClick={() => onClickCategory(index)}
          >
            {category}
          </li>
        ))}
      </ul>
    </nav>
  );
});

export default Categories;
