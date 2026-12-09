
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { WishlistProvider } from './context/WishlistContext'
import { CartProvider } from './context/CartContext'
import ScrollToTop from './components/ScrollToTop'
import { Toaster } from 'react-hot-toast'
import './App.css'

import Home from './pages/Home'
import MainLayout from './layouts/Mainlayout'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import Orders from './pages/Orders'
import ForgotPassword from './pages/ForgotPassword'



function App() {


  return (
    <>
      <CartProvider>
        <WishlistProvider>


          <BrowserRouter>
            <ScrollToTop />

            <Toaster
              position="top-right"
              reverseOrder={false}
              toastOptions={{
                duration: 2500,
                style: {
                  background: '#17243A',
                  color: '#FFFFFF',
                  borderRadius: '10px',
                  padding: '14px 18px'
                },
                success: {
                  iconTheme: {
                    primary: '#C6A77B',
                    secondary: '#FFFFFF'
                  }
                }
              }}
            />
            <Routes>

              <Route element={MainLayout()}>

                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/orders" element={<Orders />} />

              </Route>

              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="*" element={<NotFound />} />



            </Routes>

          </BrowserRouter>


        </WishlistProvider>
      </CartProvider>
    </>
  )
}

export default App
