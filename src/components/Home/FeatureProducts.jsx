






import { useState } from 'react'
import { Link } from 'react-router-dom'
// import UseProducts from '../../hooks/useProducts'
import UseProducts from '../../hooks/UseProducts'
import ProductGrid from '../ProductGrid'

const FeaturedProducts = () => {
  const { product, loading, error } = UseProducts()

  const [selectedCategory, setSelectedCategory] = useState('all')

  // Available categories
  const categories = [
  'all',
  'smartphones',
  'laptops',
  'mens-shirts',
  'womens-dresses',
  'furniture'
]

const categoryLabels = {
  all: 'All Products',
  smartphones: 'Mobiles',
  laptops: 'Laptops',
  'mens-shirts': 'Fashion',
  'womens-dresses': 'Dresses',
  furniture: 'Home & Living'
}

  // Filter products
  const filteredProducts =
    selectedCategory === 'all'
      ? product.slice(0, 8)
      : product.filter(
          (product) => product.category === selectedCategory
        )

  return (
    <section className="bg-white px-4 py-16 sm:px-8 lg:px-12">

      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-gold">
          Our Collection
        </p>

        <h2 className="text-2xl font-bold text-brand-navy sm:text-3xl">
          Featured Products
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Discover our handpicked products
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex gap-3 overflow-x-auto pb-3">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full min-w-28 sm:min-w-44 px-5 py-2 text-sm font-medium capitalize transition ${
              selectedCategory === category
                ? 'bg-brand-navy text-white'
                : 'bg-brand-cream text-brand-navy hover:bg-brand-gold'
            }`}
          >
            
            {categoryLabels[category]}
          </button>
        ))}

      </div>

      {loading && (
        <ProductGrid products={product} loading={loading} />
      )}

      {error && (
        <p className="py-10 text-center text-red-500">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <p className="py-10 text-center text-gray-500">
              No products found in this category.
            </p>
          )}

          <div className="mt-10 text-center">
            <Link
              to="/shop"
              className="inline-block rounded-md border border-brand-navy px-8 py-3 font-semibold text-brand-navy transition hover:bg-brand-navy hover:!text-white"
            >
              View All Products
            </Link>
          </div>
        </>
      )}

    </section>
  )
}

export default FeaturedProducts

