
import { Link } from 'react-router-dom'

const Categories = [
  {
    name: 'Mobiles',
    image: '/categories/mobiles.jpg',
  },
  {
    name: 'Fashion',
    image: '/categories/fashion.png',
  },
  {
    name: 'Shoes',
    image: '/categories/shoes.png',
  },
  {
    name: 'Watches',
    image: '/categories/watches.png',
  },
  {
    name: 'Electronics',
    image: '/categories/electronics.png',
  },
  {
    name: 'Home & Living',
    image: '/categories/home.png',
  },
]

const CategorySection = () => {
  return (
    <section className="w-full  px-4  md:px-6 lg:px-8 py-16 bg-brand-cream">

      <div className=" mx-auto">

        {/* Section Heading */}
        <div className=" mb-10 flex flex-col items-center justify-around h-32">
          <span className="text-brand-gold uppercase tracking-widest font-semibold text-sm">
            Explore Collection
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mt-3">
            Shop By Categories
          </h2>

          <p className="text-gray-500 mt-3">
            Find everything you need in one place.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 w-full lg:grid-cols-6 gap-3">

          {Categories.map((category) => (
            <Link
              to="/shop"
              key={category.name}
              className="group relative h-48  sm:h-56 overflow-hidden rounded-xl"
            >

              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-300"></div>

              {/* Category Name */}
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white text-lg md:text-xl font-bold text-center px-2">
                  {category.name}
                </h3>
              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  )
}

export default CategorySection
