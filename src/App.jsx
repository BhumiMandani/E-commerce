import React from 'react'
import Home from './pages/home/Home'
import { BrowserRouter ,Route,Routes } from 'react-router-dom'
import Nav from './component/nav/Nav'
import Footer from './component/Footer/Footer'
import Shop from './pages/shop/Shop'
import Cart from './pages/cart/Cart'
import Contact from './pages/Contact/Contact'

const App = () => {
  return (
    <>
        <BrowserRouter>
        <Nav />
          <Routes>
            <Route  path ="/" element={<Home />} />
            <Route  path ="/shop" element={<Shop />} />
             <Route  path ="/cart" element={<Cart />} />
             <Route  path ="/Contact" element={<Contact />} />
          </Routes>
        <Footer />
        </BrowserRouter>
    </>
  )
}

export default App