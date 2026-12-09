import { FaHeart, FaShoppingCart } from 'react-icons/fa'
import { IoSearch } from 'react-icons/io5'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useState } from 'react'


const SearchBar = (menuOpen) => {
  const [search, setSearch] = useState('') 
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()

    if (!search.trim()) return

    navigate(`/shop?search=${encodeURIComponent(search.trim())}`)
    setSearch("")
  }
  const { cartCount } = useCart()
  const { wishlistItems } = useWishlist()
  return (
    <div className='w-full flex items-center  gap-6' >

      {/* Search Input */}

      
      <div className="flex-1 flex items-center min-w-0  ">
      <form  onSubmit={handleSearch} className="flex w-full items-center">

        <input
          type="text"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          // onClick={(e)=> handleSearch()}
          placeholder="Search products..."
          className="w-full sm:w-full h-11 px-4 bg-white text-black  text-center outline-none"
        />

        <button type='submit' className="h-11 w-24  px-5 bg-brand-gold text-black flex items-center justify-center rounded-r-md">
          <IoSearch size={25} />
        </button>
</form>
      </div>

      {/* Wishlist & Cart */}

      <div className="flex items-center  min-w-20 gap-4 shrink-0 ">

        {/* Wishlist */}
        <Link to="/wishlist" className=" relative  hover:text-brand-gold">
          <FaHeart size={22} />
            {wishlistItems.length > 0 && (
    <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-red-200 text-xs font-bold text-red-600">
      {wishlistItems.length}
    </span>
  )}
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative inline-flex mr-2 hover:text-brand-gold"
        >
          <FaShoppingCart size={23} />

          {
            cartCount > 0 && (
              <span className="absolute -top-3 -right-4 bg-brand-gold text-black text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span> 
            )
          }
        </Link>

      </div>

    </div>
  )
}

export default SearchBar
