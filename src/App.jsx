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

const Shop = lazy(() => import('./pages/Shop'))
const Contact = lazy(() => import('./pages/Contact'))
const About = lazy(() => import('./pages/About'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Cart = lazy(() => import('./pages/Cart'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Profile = lazy(() => import('./pages/Profile'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Orders = lazy(() => import('./pages/Orders'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))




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
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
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
