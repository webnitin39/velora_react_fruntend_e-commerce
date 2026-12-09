
import {
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaHeadset
} from 'react-icons/fa'

const features = [
  {
    id: 1,
    icon: <FaTruck />,
    title: 'Free Shipping',
    description: 'Enjoy convenient delivery on eligible orders.'
  },
  {
    id: 2,
    icon: <FaShieldAlt />,
    title: 'Secure Payments',
    description: 'Shop with confidence using secure payment methods.'
  },
  {
    id: 3,
    icon: <FaUndo />,
    title: 'Easy Returns',
    description: 'Simple returns on eligible products.'
  },
  {
    id: 4,
    icon: <FaHeadset />,
    title: 'Customer Support',
    description: 'We are here to help with your shopping queries.'
  }
]

const WhyChooseUs = () => {
  return (
    <section className="bg-brand-cream px-4 py-16 sm:px-8 lg:px-12">

      {/* Section Heading */}
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-gold">
          The Velora Experience
        </p>

        <h2 className="text-2xl font-bold text-brand-navy sm:text-3xl">
          Why Choose Velora?
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
          We focus on making your shopping experience simple,
          convenient and enjoyable.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {features.map((feature) => (
          <div
            key={feature.id}
            className="group rounded-xl border border-gray-200 bg-white p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-brand-gold hover:shadow-lg"
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-navy text-2xl text-brand-gold transition group-hover:bg-brand-gold group-hover:text-brand-navy">
              {feature.icon}
            </div>

            <h3 className="mt-5 text-lg font-bold text-brand-navy">
              {feature.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              {feature.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default WhyChooseUs
