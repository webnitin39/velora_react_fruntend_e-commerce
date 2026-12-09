
import { Link } from 'react-router-dom'
import { FaExclamationTriangle } from 'react-icons/fa'

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-brand-cream px-4 py-16">

      <div className="max-w-lg text-center">

        <FaExclamationTriangle className="mx-auto text-6xl text-brand-gold" />

        <h1 className="mt-6 text-8xl font-extrabold text-brand-navy">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-brand-navy">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-500">
          Sorry! The page you are looking for doesn't exist
          or may have been moved.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

          <Link
            to="/"
            className="rounded-lg bg-brand-navy px-8 py-3 font-semibold !text-white transition hover:bg-brand-gold"
          >
            Back to Home
          </Link>

          <Link
            to="/shop"
            className="rounded-lg border border-brand-navy px-8 py-3 font-semibold !text-brand-navy transition hover:bg-white"
          >
            Explore Shop
          </Link>

        </div>

      </div>

    </div>
  )
}

export default NotFound
