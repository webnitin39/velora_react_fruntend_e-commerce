
import { Link, useNavigate } from 'react-router-dom'
import { FaHeart, FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import toast from 'react-hot-toast'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  } = useWishlist()

  const liked = isInWishlist(product.id)

  const handleWishlist = () => {
    if (liked) {
      removeFromWishlist(product.id)
      toast.success('Removed from wishlist')
    } else {
      addToWishlist(product)
      toast.success('Added to wishlist')
    }
  }

  const handleAddToCart = () => {
    addToCart(product)
    toast.success('Product added to cart')
    navigate('/Cart')
  }

  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div className="relative flex h-52 items-center justify-center bg-brand-cream p-5 sm:h-60">

        <Link
          to={`/product/${product.id}`}
          className="h-full w-full"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow transition hover:scale-110 ${liked ? 'text-red-500' : 'text-gray-500 '
            }`}
        >
          <FaHeart />
        </button>

      </div>

      {/* Product Information */}
      <div className="p-4">

        <p className="text-xs capitalize text-gray-500">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-2 line-clamp-1 font-semibold text-brand-navy">
            {product.title}
          </h3>
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-brand-navy">
            ${product.price}
          </span>

          <span className="text-sm text-amber-600">
            ★ {product.rating}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="mt-4 flex w-full items-center justify-center gap-3 rounded-md bg-brand-navy px-0.5 sm:px-3 py-2.5 text-[10px] sm:text-sm font-semibold text-white transition hover:bg-brand-gold hover:text-brand-navy"
        >
          <FaShoppingCart />
          Add to Cart
        </button>

      </div>
    </div>
  )
}

export default ProductCard
