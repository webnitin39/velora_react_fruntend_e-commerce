
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[500px] md:min-h-[650px] overflow-hidden flex items-center justify-center">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/HeroPageBg.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-brand-navy/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 py-16 text-center text-white flex flex-col items-center gap-6">

        <span className="text-brand-gold text-sm md:text-base font-semibold tracking-[4px] uppercase">
          Welcome to Velora
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
          Discover Your
          <span className="block text-brand-gold">
            Everyday Essentials
          </span>
        </h1>

        <p className="max-w-2xl text-gray-200 text-base md:text-lg leading-relaxed">
          Explore fashion, electronics, accessories and lifestyle products
          — everything you need, all in one place.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-3">

          <Link
            to="/shop"
            className="bg-brand-gold text-brand-navy px-8 py-3 rounded-md font-bold hover:bg-white transition duration-300"
          >
            Shop Now
          </Link>

          <Link
            to="/shop"
            className="border border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-black/70 hover:text-brand-navy transition duration-300"
          >
            Explore Collection
          </Link>

        </div>

      </div>
    </section>
  )
}

export default HeroSection
