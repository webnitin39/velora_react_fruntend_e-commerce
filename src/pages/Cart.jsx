import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { FaTrash } from 'react-icons/fa'
import toast from 'react-hot-toast'

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-brand-navy">
          Your Cart is Empty
        </h2>
      </div>
    )
  }

  return (
    <section className="min-h-screen bg-brand-cream px-4 py-12 sm:px-8 lg:px-12">

      <h1 className="mb-8 text-3xl font-bold text-brand-navy">
        Shopping Cart
      </h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center gap-4 rounded-xl bg-white p-4 shadow-sm"
          >
            <Link  to={`/product/${item.id}`}>
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-24 w-24 object-contain"
            />
            </Link>

            <div className="min-w-0 flex-1">
            <Link  to={`/product/${item.id}`}>
              <h3 className="font-semibold text-brand-navy">
                {item.title}
              </h3>
            </Link>


              <p className="mt-1 font-bold">
                ${item.price}
              </p>

              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity === 1}
                  className="rounded border px-3 py-1 disabled:opacity-40"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="rounded border px-3 py-1"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => {
  removeFromCart(item.id)
  toast.success('Product removed from cart')
}}
              className="flex items-center gap-2 text-red-500 hover:text-red-700"
            >
              <FaTrash />
              Remove
            </button>
          </div>
        ))}
      </div>






<div className="bg-white rounded-xl p-6 shadow-sm">

  <h2 className="text-xl font-bold text-brand-navy mb-5">
    Cart Summary
  </h2>

  <div className="flex justify-between text-gray-600">
    <span>Subtotal</span>
    <span>${cartTotal.toFixed(2)}</span>
  </div>

  <div className="flex justify-between text-gray-600 mt-3">
    <span>Shipping</span>
    <span className="text-green-600">Free</span>
  </div>

  <div className="border-t mt-5 pt-4 flex justify-between text-lg font-bold">
    <span>Total</span>
    <span>${cartTotal.toFixed(2)}</span>
  </div>

  <Link
    to="/checkout"
    className="block w-full text-center bg-brand-navy !text-white py-3.5 rounded-lg font-semibold hover:bg-brand-gold transition mt-5"
  >
    Proceed to Checkout
  </Link>

  <Link
    to="/shop"
    className="block text-center text-brand-navy mt-4 hover:text-brand-gold"
  >
    Continue Shopping
  </Link>

</div>

    </section>
  )
}

export default Cart