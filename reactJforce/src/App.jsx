 import React from 'react'
import Home from './component/Home'
import {Route, Routes} from 'react-router-dom'
import ProductDetails from './component/ProductDetails'
import Login from './component2/Login'
import Register from './component2/Register'
import CartPage from './component/CartPage'
 
 const App = () => {
   return (
     <div>
        <Routes>
         <Route path='/' element={<Register/>} />
         <Route path='/login' element={<Login />} />
         <Route path='/home' element={<Home/>} />
        <Route path='/product/:id' element={<ProductDetails/>} />
          <Route path="/cart" element={<CartPage />}
        />
      </Routes>
     </div>
   )
 }
 
 export default App
 