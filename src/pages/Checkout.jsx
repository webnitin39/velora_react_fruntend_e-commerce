
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart()

  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handleSubmit = (e) => {
  e.preventDefault()

  const newOrder = {
    id: `VL${Date.now()}`,
    date: new Date().toISOString(),
    items: cartItems,
    total: cartTotal,
    status: 'Order Placed'
  }

  const savedOrders = JSON.parse(
    localStorage.getItem('velora-orders') || '[]'
  )

  localStorage.setItem(
    'velora-orders',
    JSON.stringify([newOrder, ...savedOrders])
  )

  clearCart()
  setOrderPlaced(true)
}

  // Order Confirmation
  if (orderPlaced) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-brand-cream px-4 py-16">
        <div className="bg-white rounded-2xl shadow-sm p-8 max-w-md w-full text-center">

          <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>

          <h1 className="text-2xl font-bold text-brand-navy mt-5">
            Order Confirmed!
          </h1>

          <p className="text-gray-500 mt-3">
            Your demo order has been placed successfully.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 border-2  px-7 py-3 rounded-lg bg-brand-navy !text-white hover:!text-brand-cream  hover:bg-brand-gold  transition "
          >
            Continue Shopping
          </Link>

        </div>
      </section>
    )
  }

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center bg-brand-cream px-4 text-center">

        <h2 className="text-2xl font-bold text-brand-navy">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500 mt-3">
          Add some products before proceeding to checkout.
        </p>

        <Link
          to="/shop"
          className="mt-6 bg-brand-navy !text-white px-6 py-3 rounded-lg"
        >
          Explore Products
        </Link>

      </section>
    )
  }

  return (
    <section className="bg-brand-cream min-h-screen px-4 sm:px-8 lg:px-12 py-12">

      {/* Heading */}
      <div className="mb-10">
        <p className="text-brand-gold font-semibold tracking-widest text-sm">
          COMPLETE YOUR PURCHASE
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold text-brand-navy mt-2">
          Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">

          {/* Customer Details */}
          <div className="bg-white rounded-xl p-5 sm:p-8 shadow-sm">

            <h2 className="text-xl font-bold text-brand-navy mb-6">
              Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Full Name */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-brand-gold"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-brand-gold"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="10 digit mobile number"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-brand-gold"
                />
              </div>

              {/* Address */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Street Address
                </label>

                <textarea
                  name="address"
                  required
                  rows={3}
                  placeholder="House number, street, area"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-brand-gold resize-none"
                />
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  required
                  placeholder="Enter city"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-brand-gold"
                />
              </div>

              {/* State */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State
                </label>

                <input
                  type="text"
                  name="state"
                  required
                  placeholder="Enter state"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-brand-gold"
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PIN Code
                </label>

                <input
                  type="text"
                  name="pincode"
                  required
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="6 digit PIN code"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-brand-gold"
                />
              </div>

              {/* Country */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>

                <input
                  type="text"
                  name="country"
                  required
                  defaultValue="India"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-brand-gold"
                />
              </div>

            </div>

            {/* Payment Method */}
            <div className="mt-10">
              <h2 className="text-xl font-bold text-brand-navy mb-5">
                Payment Method
              </h2>

              <div className="space-y-3">

                <label className="flex items-center gap-3 border border-gray-300 rounded-lg p-4 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={e => setPaymentMethod(e.target.value)}
                    className="accent-brand-navy"
                  />

                  <span className="font-medium text-gray-700">
                    Cash on Delivery
                  </span>
                </label>

                <label className="flex items-center gap-3 border border-gray-300 rounded-lg p-4 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={e => setPaymentMethod(e.target.value)}
                    className="accent-brand-navy"
                  />

                  <span className="font-medium text-gray-700">
                    Online Payment (Demo Only)
                  </span>
                </label>

              </div>
            </div>

          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl p-5 sm:p-6 shadow-sm h-fit">

            <h2 className="text-xl font-bold text-brand-navy mb-6">
              Order Summary
            </h2>

            <div className="space-y-5">
              {cartItems.map(item => (
                <div
                  key={item.id}
                  className="flex gap-3 items-center"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-16 h-16 object-contain bg-brand-cream rounded-lg p-1"
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-brand-navy line-clamp-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold text-brand-navy text-sm">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 mt-6 pt-5 space-y-3">

              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">
                  Free
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-brand-navy">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

            </div>

            <button
              type="submit"
              className="w-full mt-7 bg-brand-navy text-white py-3.5 rounded-lg font-semibold hover:bg-brand-gold transition"
            >
              Place Order
            </button>

            <p className="text-xs text-gray-400 text-center mt-4">
              Demo checkout — no actual payment or order processing.
            </p>

          </div>

        </div>
      </form>

    </section>
  )
}

export default Checkout
