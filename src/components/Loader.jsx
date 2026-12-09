
import { FaShoppingBag } from 'react-icons/fa'

const Loader = () => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-brand-cream">

      {/* Animated Logo */}
      <div className="relative flex h-20 w-20 items-center justify-center">

        <div className="absolute inset-0 animate-spin rounded-full border-4 border-brand-gold/20 border-t-brand-gold"></div>

        <FaShoppingBag className="text-3xl text-brand-navy" />

      </div>

      <h2 className="mt-6 text-2xl font-bold text-brand-navy">
        Velora<span className="text-brand-gold">.</span>
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Preparing something special for you...
      </p>

    </div>
  )
}

export default Loader
