
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const pageTitles = {
  '/': 'Home',
  '/shop': 'Shop',
  '/cart': 'Shopping Cart',
  '/wishlist': 'My Wishlist',
  '/login': 'Login',
  '/register': 'Create Account',
  '/profile': 'My Profile',
  '/orders': 'My Orders',
  '/checkout': 'Checkout'
}

const usePageTitle = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    let title = pageTitles[pathname]

    if (pathname.startsWith('/product/')) {
      title = 'Product Details'
    }

    document.title = title
      ? `${title} | Velora`
      : 'Velora | Shop Everything You Love'
  }, [pathname])
}

export default usePageTitle
