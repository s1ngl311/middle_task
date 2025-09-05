import React from 'react';
import Header from '../components/Header/Header';
import { Outlet } from 'react-router';

const MainLayout: React.FC = () => {

  return (
    <>
      <div className='wrapper'>
        <Header/>
        <section className='products_menu container'>
          <Outlet/>
        </section>
      </div>
    </>
  );
};

export default MainLayout;