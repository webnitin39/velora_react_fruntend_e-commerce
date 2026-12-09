
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBoxOpen, FaCalendarAlt } from 'react-icons/fa'

const Orders = () => {
  const [orders] = useState(() => {
    return JSON.parse(
      localStorage.getItem('velora-orders') || '[]'
    )
  })

  return (
    <div className="min-h-screen bg-brand-cream px-4 py-12 sm:px-8">

      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-navy">
            My Orders
          </h1>
          <p className="mt-2 text-gray-500">
            Track and manage your orders.
          </p>
        </div>

        {orders.length === 0 ? (

          <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">

            <FaBoxOpen className="mx-auto text-5xl text-brand-gold" />

            <h2 className="mt-5 text-xl font-bold text-brand-navy">
              No Orders Yet
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-block rounded-lg bg-brand-navy px-8 py-3 font-semibold text-white hover:bg-brand-gold transition"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="space-y-6">

            {orders.map(order => (

              <div
                key={order.id}
                className="overflow-hidden rounded-xl bg-white shadow-sm"
              >

                {/* Order Header */}
                <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center">

                  <div>
                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <p className="font-semibold text-brand-navy">
                      {order.id}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-sm text-gray-500">
                      <FaCalendarAlt />
                      Order Date
                    </p>

                    <p className="font-medium text-gray-700">
                      {new Date(order.date).toLocaleDateString('en-IN')}
                    </p>
                  </div>

                  <div>
                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                      {order.status}
                    </span>
                  </div>

                </div>

                {/* Products */}
                <div className="space-y-4 p-5">

                  {order.items.map(item => (

                    <div
                      key={item.id}
                      className="flex items-center gap-4"
                    >

                      <Link to={`/product/${item.id}`}>
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="h-16 w-16 rounded-lg object-contain"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">

                        <Link
                          to={`/product/${item.id}`}
                          className="font-semibold text-brand-navy hover:text-brand-gold"
                        >
                          {item.title}
                        </Link>

                        <p className="mt-1 text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>

                      </div>

                      <p className="font-semibold text-brand-navy">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>

                    </div>

                  ))}

                </div>

                {/* Order Total */}
                <div className="flex justify-between border-t border-gray-200 bg-gray-50 p-5">

                  <span className="font-semibold text-gray-600">
                    Order Total
                  </span>

                  <span className="text-lg font-bold text-brand-navy">
                    ${Number(order.total).toFixed(2)}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}

export default Orders
