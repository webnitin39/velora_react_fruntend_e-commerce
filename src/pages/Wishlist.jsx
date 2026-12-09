import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { FaHeart, FaTrash, FaShoppingCart } from 'react-icons/fa'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'


const Wishlist = () => {
  const navigate = useNavigate()
  const {
    wishlistItems,
    removeFromWishlist
  } = useWishlist()

  const { addToCart } = useCart()

  if (wishlistItems.length === 0) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <FaHeart className="mb-5 text-5xl text-gray-300" />

        <h2 className="text-2xl font-bold text-brand-navy">
          Your Wishlist is Empty
        </h2>

        <p className="mt-2 text-center text-gray-500">
          Save your favourite products here.
        </p>

        <Link
          to="/shop"
          className="mt-6 rounded-md !bg-brand-navy px-6 py-3 font-semibold !text-white hover:!bg-brand-gold hover:!text-brand-navy"
        >
          Explore Products
        </Link>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-brand-cream px-4 py-12 sm:px-8 lg:px-12">

      <h1 className="mb-8 text-3xl font-bold text-brand-navy">
        My Wishlist ({wishlistItems.length})
      </h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">

        {wishlistItems.map((product) => (
          <div
            key={product.id}
            className="overflow-hidden rounded-xl bg-white shadow-sm"
          >

            <Link to={`/product/${product.id}`}>
              <div className="flex h-48 items-center justify-center bg-white p-4">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-full w-full object-contain"
                />
              </div>
            </Link>

            <div className="p-4">

              <h3 className="line-clamp-1 font-semibold text-brand-navy">
                {product.title}
              </h3>

              <p className="mt-2 font-bold text-brand-navy">
                ${product.price}
              </p>

              <button
                onClick={() =>{
                  addToCart(product)
                  navigate("/cart")
                }
                }
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-brand-navy py-2 text-sm font-semibold text-white hover:bg-brand-gold hover:text-brand-navy"
              >
                <FaShoppingCart />
                Add to Cart
              </button>

              <button
                onClick={() => {
  removeFromWishlist(item.id)
  toast.success('Removed from wishlist')
}}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border border-red-200 py-2 text-sm text-red-500 hover:bg-red-50"
              >
                <FaTrash />
                Remove
              </button>

            </div>
          </div>
        ))}

      </div>
    </section>
  )
}

export default Wishlist
