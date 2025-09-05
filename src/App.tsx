import React, { Suspense } from 'react'
import './index.css'
import MainLayout from './layouts/MainLayout'
import { Routes, Route } from 'react-router'

import Home from './pages/Home'

const Error = React.lazy(() => import(/* webpackChunkName: "Error" */'./pages/Error'))

function App() {
  return(
    <>
      <Routes>
        <Route path='/' element={<MainLayout/>}>
          <Route path="" element={<Home />} />
          <Route path="*" element={<Suspense><Error/></Suspense>} />
        </Route>
      </Routes>
    </>
  )
}

export default App;