import { lazy, Suspense } from 'react'


import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { WishlistProvider } from './context/WishlistContext'
import { CartProvider } from './context/CartContext'
import ScrollToTop from './components/ScrollToTop'
import { Toaster } from 'react-hot-toast'
import './App.css'
import usePageTitle from './hooks/usePageTitles'
import Loader from './components/Loader'
import MainLayout from './layouts/MainLayout'

const Home = lazy(() => import('./pages/Home'))
// import Home from './pages/Home'

// import MainLayout from './layouts/Mainlayout'
const Shop = lazy(() => import('./pages/Shop'))
// import Shop from './pages/Shop'
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
// import ProductDetails from './pages/ProductDetails'
const Cart = lazy(() => import('./pages/Cart'))
// import Cart from './pages/Cart'
const Wishlist = lazy(() => import('./pages/Wishlist'))
// import Wishlist from './pages/Wishlist'
const Checkout = lazy(() => import('./pages/Checkout'))
// import Checkout from './pages/Checkout'
const Profile = lazy(() => import('./pages/Profile'))
// import Profile from './pages/Profile'
const Login = lazy(() => import('./pages/Login'))
// import Login from './pages/Login'
const Register = lazy(() => import('./pages/Register'))
// import Register from './pages/Register'
const NotFound = lazy(() => import('./pages/NotFound'))
// import NotFound from './pages/NotFound'
const Orders = lazy(() => import('./pages/Orders'))
// import Orders from './pages/Orders'
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
// import ForgotPassword from './pages/ForgotPassword'



function App() {

  const PageTitleHandler = () => {
  usePageTitle()
  return null
}

usePageTitle
  return (
    <>
      <CartProvider>
        <WishlistProvider>


          <BrowserRouter>
          <PageTitleHandler />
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
            <Suspense fallback={<Loader />}>
            <Routes>

              <Route element={MainLayout()} >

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
            
            </Suspense>

          </BrowserRouter>


        </WishlistProvider>
      </CartProvider>
    </>
  )
}

export default App
