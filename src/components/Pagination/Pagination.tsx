import React from 'react';
import ReactPaginate from 'react-paginate';
import styles from './Pagination.module.css';
import { useSelector } from 'react-redux';
import { selectFilter } from '../../redux/filter/selectors';

type PaginationProps = {
  currentPage: number;
  onChangePage: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = React.memo(({ currentPage, onChangePage }) => {
  const { categoryId} = useSelector(selectFilter)

  return (
    <div>
      <ReactPaginate
        activeClassName={styles.select}
        className={styles.pagination}
        breakLabel="..."
        nextLabel=">"
        onPageChange={(e) => onChangePage(e.selected + 1)}
        pageRangeDisplayed={6}
        pageCount={categoryId > 0 ? 2 : 3}
        forcePage={currentPage - 1}
        previousLabel="<"
      />
    </div>
  );
})

export default Pagination;
