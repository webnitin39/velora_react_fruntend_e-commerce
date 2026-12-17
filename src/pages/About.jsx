
import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <main className="bg-brand-cream text-[#252525]">

      {/* Hero Section */}
      <section className="bg-[#17243A] text-white py-24 px-5 text-center">
        <p className="text-[#C6A77B] uppercase tracking-[4px] text-sm mb-4">
          Discover VELORA
        </p>

        <h1 className="text-4xl md:text-6xl font-serif mb-6">
          About Us
        </h1>

        <p className="max-w-2xl mx-auto text-gray-300 leading-7">
          We believe shopping should be simple, inspiring,
          and meaningful. Discover a collection designed
          to bring quality and style into everyday life.
        </p>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="text-[#C6A77B] uppercase tracking-widest text-sm mb-3">
            Our Story
          </p>

          <h2 className="text-3xl md:text-4xl font-serif mb-6">
            A Better Way to Shop
          </h2>

          <p className="text-gray-600 leading-8">
            VELORA was created with a simple vision:
            to make quality products and modern style
            accessible to everyone.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            From everyday essentials to lifestyle products,
            we bring together carefully selected collections
            that make your shopping experience special.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-8 bg-[#17243A] !text-white px-8 py-3 hover:bg-[#C6A77B] transition"
          >
            Explore Collection
          </Link>
        </div>

        <div className="h-[350px] bg-[#E8E2D8] flex items-center justify-center">
          <span className="text-4xl font-serif text-brand-navy">
            VELORA
          </span>
        </div>

      </section>


{/* Our Mission */}
<section className="bg-white py-20 px-5 text-center">

  <p className="text-[#C6A77B] uppercase tracking-widest text-sm mb-3">
    Our Mission
  </p>

  <h2 className="text-3xl md:text-4xl font-serif text-brand-navy mb-6">
    Quality Meets Everyday Style
  </h2>

  <p className="max-w-3xl mx-auto text-gray-600 leading-8">
    Our mission is to create a shopping destination where
    quality, convenience and style come together.
    We aim to make every shopping experience comfortable
    and enjoyable.
  </p>

</section>


{/* Why Choose VELORA */}
<section className="max-w-7xl mx-auto px-5 py-20">

  <div className="text-center mb-12">
    <p className="text-[#C6A77B] uppercase tracking-widest text-sm mb-3">
      The VELORA Experience
    </p>

    <h2 className="text-3xl md:text-4xl font-serif text-brand-navy">
      Why Choose VELORA?
    </h2>
  </div>

  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

    {[
      {
        title: "Quality Products",
        description: "Carefully selected products for everyday needs."
      },
      {
        title: "Modern Style",
        description: "Discover collections that match your lifestyle."
      },
      {
        title: "Easy Shopping",
        description: "A simple and smooth shopping experience."
      },
      {
        title: "Customer First",
        description: "Your shopping experience matters to us."
      }
    ].map((item, index) => (
      <div
        key={index}
        className="bg-white p-8 text-center border border-gray-100 hover:shadow-lg transition"
      >
        <h3 className="text-xl font-serif text-brand-navy mb-4">
          {item.title}
        </h3>

        <p className="text-gray-500 leading-7 text-sm">
          {item.description}
        </p>
      </div>
    ))}

  </div>

</section>




{/* CTA Section */}
<section className="bg-[#17243A] py-20 px-5 text-center">

  <p className="text-[#C6A77B] uppercase tracking-[3px] text-sm mb-4">
    Find Your Style
  </p>

  <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">
    Discover Something Special
  </h2>

  <p className="max-w-xl mx-auto text-gray-300 leading-7 mb-8">
    Explore our collection and find products that
    perfectly match your everyday lifestyle.
  </p>

  <Link
    to="/shop"
    className="inline-block bg-[#C6A77B] !text-brand-navy px-10 py-3 font-medium hover:bg-white transition"
  >
    Shop Now
  </Link>

</section>



    </main>
  )
}

export default About
