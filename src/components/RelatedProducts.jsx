import { Link } from 'react-router-dom'
import ProductGrid from './ProductGrid'

const RelatedProducts = ({ products, currentProduct }) => {

  const relatedProducts = products
    .filter(product =>
      product.category === currentProduct.category &&
      product.id !== currentProduct.id
    )
    .slice(0, 4)

  if (relatedProducts.length === 0) return null

  return (
    <section className="px-4 sm:px-8 lg:px-12 py-16 bg-white">

      <div className="flex items-center justify-between mb-8">

        <div>
          <p className="text-brand-gold text-sm font-semibold tracking-widest">
            YOU MAY ALSO LIKE
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy mt-2">
            Related Products
          </h2>
        </div>

        <Link
          to="/shop"
          className="text-sm font-semibold text-brand-navy hover:text-brand-gold transition"
        >
          View All
        </Link>

      </div>

      <ProductGrid products={relatedProducts} />

    </section>
  )
}

export default RelatedProducts