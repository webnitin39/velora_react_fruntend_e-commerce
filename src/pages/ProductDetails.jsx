import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaHeart, FaShoppingCart, FaStar, FaMinus, FaPlus } from 'react-icons/fa'
import RelatedProducts from '../components/RelatedProducts'
import UseProducts from '../hooks/UseProducts'
import Loader from '../components/Loader'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { product, loading, error } = UseProducts()
  const { addToCart } = useCart()

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  } = useWishlist()

  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState('')

  const Item = product.find(item => item.id === Number(id))

  useEffect(() => {
    if (Item) {
      setSelectedImage(Item.thumbnail)
      setQuantity(1)
    }
  }, [Item])

  if (loading) return <Loader />

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500">{error}</p>
        <Link to="/shop" className="text-brand-navy underline mt-4 inline-block">
          Back to Shop
        </Link>
      </div>
    )
  }

  if (!Item) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-brand-navy">
          Product Not Found
        </h2>
        <Link
          to="/shop"
          className="inline-block mt-5 bg-brand-navy text-white px-6 py-3 rounded-lg"
        >
          Back to Shop
        </Link>
      </div>
    )
  }

  const liked = isInWishlist(Item.id)
  const images = Item.images?.length
    ? Item.images
    : [Item.thumbnail]

  const handleWishlist = () => {
    if (liked) {
      removeFromWishlist(Item.id)
    } else {
      addToWishlist(Item)
    }
  }

  const handleAddToCart = () => {
    addToCart(Item, quantity)
    navigate('/cart')
  }

  const handleBuyNow = () => {
    addToCart(Item, quantity)
    navigate('/checkout')
  }

  return (
    <>
      <section className="bg-brand-cream min-h-screen px-4 sm:px-8 lg:px-12 py-10">

        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-brand-gold">Home</Link>
          {' / '}
          <Link to="/shop" className="hover:text-brand-gold">Shop</Link>
          {' / '}
          <span className="text-brand-navy capitalize">{Item.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Product Images */}
          <div>
            <div className="bg-white rounded-2xl p-5 sm:p-8">
              <img
                src={selectedImage || Item.thumbnail}
                alt={Item.title}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-80 sm:h-112.5 object-contain"
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  onClick={() => setSelectedImage(image)}
                  className={`shrink-0 w-20 h-20 bg-white rounded-lg p-2 border-2 ${selectedImage === image
                    ? 'border-brand-gold'
                    : 'border-transparent'
                    }`}
                >
                  <img
                    src={image}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    alt={`${Item.title} ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col">

            <p className="text-brand-gold uppercase tracking-widest text-sm font-semibold">
              {Item.category}
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-brand-navy mt-3">
              {Item.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center gap-1 text-amber-500">
                <FaStar />
                <span className="font-semibold">{Item.rating}</span>
              </div>
              <span className="text-sm text-gray-500">
                ({Item.reviews?.length || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-6">
              <h2 className="text-3xl font-bold text-brand-navy">
                ${Item.price}
              </h2>

              {Item.discountPercentage > 0 && (
                <span className="text-sm text-green-700 bg-green-100 px-3 py-1 rounded-full">
                  {Item.discountPercentage.toFixed(0)}% OFF
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-7 mt-6">
              {Item.description}
            </p>

            {/* Stock */}
            <p className={`mt-5 text-sm font-semibold ${Item.stock > 0 ? 'text-green-700' : 'text-red-600'
              }`}>
              {Item.stock > 0
                ? `${Item.stock} items available`
                : 'Out of Stock'}
            </p>

            {/* Quantity */}
            <div className="mt-7">
              <p className="font-semibold text-brand-navy mb-3">
                Quantity
              </p>

              <div className="flex items-center border border-gray-300 rounded-lg w-fit bg-white">
                <button
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  className="p-3 disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  <FaMinus size={12} />
                </button>

                <span className="w-12 text-center font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(prev => Math.min(Item.stock, prev + 1))}
                  disabled={quantity >= Item.stock}
                  className="p-3 disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  <FaPlus size={12} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-8">

              <button
                onClick={handleAddToCart}
                disabled={Item.stock <= 0}
                className="flex-1 flex items-center justify-center gap-2 bg-brand-navy text-white py-3.5 rounded-lg hover:bg-brand-gold transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaShoppingCart />
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                disabled={Item.stock <= 0}
                className="flex-1 bg-brand-gold text-brand-navy font-semibold py-3.5 rounded-lg hover:bg-brand-navy hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>

            </div>

            {/* Wishlist */}
            <button
              onClick={handleWishlist}
              className={`flex items-center gap-2 mt-5 font-medium ${liked ? 'text-red-500' : 'text-gray-600'
                }`}
            >
              <FaHeart />
              {liked ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>

            {/* Additional Information */}
            <div className="border-t border-gray-300 mt-8 pt-5 text-sm text-gray-500 space-y-2">
              <p>Brand: <span className="text-brand-navy">{Item.brand || 'Velora'}</span></p>
              <p>Category: <span className="text-brand-navy capitalize">{Item.category}</span></p>
              <p>SKU: <span className="text-brand-navy">{Item.sku || Item.id}</span></p>
            </div>

          </div>
        </div>
      </section>



      <RelatedProducts products={product}
        currentProduct={Item}
      />
    </>

  )
}

export default ProductDetails