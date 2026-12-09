

import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import useProducts from '../hooks/UseProducts'
import ProductGrid from '../components/ProductGrid'
import FilterSidebar from '../components/FilterSidebar'
import Loader from '../components/Loader'

const Shop = () => {
  const { product, loading, error } = useProducts()
  const [showFilters, setShowFilters] = useState(false)

  // const [search, setSearch] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()

const search = searchParams.get('search') || ''

const handleSearchChange = (value) => {
  setSearchParams(value ? { search: value } : {})
}
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')
  const [maxPrice, setMaxPrice] = useState(2000)

  const categories = [
    'all',
    ...new Set(product.map(product => product.category))
  ]

  // Filter Products
  let filteredProducts = product.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory

    const matchesPrice = product.price <= maxPrice

    return matchesSearch && matchesCategory && matchesPrice
  })

  // Sort Products
  if (sortBy === 'low-high') {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'high-low') {
    filteredProducts.sort((a, b) => b.price - a.price)
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating)
  }

  if (loading) return <Loader />

  if (error) {
    return <p className="text-center py-20">{error}</p>
  }

  return (
    <section className="bg-brand-cream min-h-screen px-4 sm:px-8 lg:px-12 py-12">

      {/* Heading */}
      <div className="mb-10">
        <p className="text-brand-gold font-semibold tracking-widest text-sm">
          EXPLORE VELORA
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold text-brand-navy mt-2">
          Our Collection
        </h1>

        <p className="text-gray-500 mt-3">
          Discover products for your everyday lifestyle.
        </p>
      </div>

      {/* Search and Sorting */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          // onChange={e => setSearch(e.target.value)}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="flex-1 px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-brand-gold"
        />

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="px-4 py-3 rounded-lg border border-gray-300 bg-white outline-none"
        >
          <option value="default">Default Sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

        <button
  onClick={() => setShowFilters(true)}
  className="lg:hidden flex items-center justify-center gap-2 bg-brand-navy text-white  px-5 py-3 rounded-lg"
>
  <span>Filters</span>
</button>

      </div>

      {/* Mobile Category Filter */}
      <div className="flex lg:hidden gap-3 overflow-x-auto pb-4 mb-5">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full whitespace-nowrap capitalize ${
              selectedCategory === category
                ? 'bg-brand-navy text-white'
                : 'bg-white text-brand-navy'
            }`}
          >
            {category === 'all'
              ? 'All Products'
              : category.replaceAll('-', ' ')}
          </button>
        ))}
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8">

        {/* Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />
        </div>

        {/* Products */}
        <div>
          <p className="text-gray-600 mb-5">
            Showing {filteredProducts.length} products
          </p>

          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="bg-white rounded-xl text-center py-20">
              <h2 className="text-xl font-semibold text-brand-navy">
                No Products Found
              </h2>

              <p className="text-gray-500 mt-2">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>

      </div>


      {showFilters && (
  <div className="fixed inset-0 z-50 lg:hidden">

    {/* Background Overlay */}
    <div
      onClick={() => setShowFilters(false)}
      className="absolute inset-0 bg-black/50"
    />

    {/* Drawer */}
    <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-brand-cream p-5 overflow-y-auto">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-brand-navy">
          Product Filters
        </h2>

        <button
          onClick={() => setShowFilters(false)}
          className="text-2xl text-brand-navy"
        >
          &times;
        </button>
      </div>

      <FilterSidebar
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />

      <button
        onClick={() => setShowFilters(false)}
        className="w-full mt-5 bg-brand-navy text-white py-3 rounded-lg"
      >
        Apply Filters
      </button>

    </div>
  </div>
)}

    </section>
  )
}

export default Shop
