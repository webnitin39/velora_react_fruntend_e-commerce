
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEnvelope, FaArrowLeft } from 'react-icons/fa'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    // Frontend demo only
    setSuccess(true)
    setEmail('')
  }

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg sm:p-9">

        <div className="mb-8 text-center">

          <Link to="/" className="text-3xl font-bold text-brand-navy">
            Velora<span className="text-brand-gold">.</span>
          </Link>

          <div className="mx-auto mt-7 flex h-16 w-16 items-center justify-center rounded-full bg-brand-cream text-2xl text-brand-gold">
            <FaEnvelope />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-brand-navy">
            Forgot Password?
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Enter your email address to reset your password.
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              If this email is registered, password reset instructions would be sent.
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-brand-navy py-3.5 font-semibold text-white transition hover:bg-brand-gold"
          >
            Reset Password
          </button>

        </form>

        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-brand-gold hover:underline"
        >
          <FaArrowLeft />
          Back to Login
        </Link>

      </div>

    </div>
  )
}

export default ForgotPassword

