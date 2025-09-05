import { useDispatch, useSelector } from 'react-redux';
import Categories from '../components/Categories/Categories';
import { setCategoryId, setCurrentPage } from '../redux/filter/slice';
import Sort from '../components/Sort/Sort';
import { useCallback, useEffect, useRef, useState } from 'react';
import { selectFilter } from '../redux/filter/selectors';
import { selectProductsData } from '../redux/product/selectors';
import { fetchProducts } from '../redux/product/asyncActions';
import Products, { ProductsProps } from '../components/Products/Products';
import Pagination from '../components/Pagination/Pagination';

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const { categoryId, sort, currentPage } = useSelector(selectFilter);
  const { items, status } = useSelector(selectProductsData);
  const [type, setType] = useState('')
  const isMounted = useRef(false)

  const onClickCategory = useCallback((id: number) => {
    dispatch(setCategoryId(id));
  }, []);

  const fetchGetProducts = async () => {
    const sortBy = sort.sortProperty;

    //@ts-ignore
    dispatch(fetchProducts({ 
      sortBy,
      type,
      currentPage: String(currentPage) }));
  };


  useEffect(() => {

      switch (categoryId) {
      case 0:
        setType( '');
        break;
      case 1:
        setType('food');
        break;
      case 2:
        setType('clothes');
        break;
      case 3:
        setType('technic');
        break;
    }
    
    fetchGetProducts();
  }, [categoryId, type, sort.sortProperty, currentPage]);

  const onChangePage = (number: number) => {
    dispatch(setCurrentPage(number));
  };

  const products = items.map((obj: any) => <Products key={obj.id} {...obj} />);
  
  return (
    <>
      <section className='category_section'>
        <Categories categoryId={categoryId} onClickCategory={onClickCategory} />
        <Sort sort={sort} />
      </section>
      <section className="products-menu container">
        {status === 'error' ? (
          <div className="content_error-info">
            <h2>Произошла ошибка 😕</h2>
            <p>К сожалению, не удалось получить товары. Попробуйте повторить попытку позже.</p>
          </div>
        ) : (
          <div className={categoryId == 0 ? 'content_items' : 'content_items_type'}>
            {status === 'loading' ? <div>Загрузка...</div> : products}
          </div>
        )}
      </section>
      <section className="container">
        <Pagination currentPage={currentPage} onChangePage={onChangePage} />
      </section>
    </>
  );
}

export default Home;
