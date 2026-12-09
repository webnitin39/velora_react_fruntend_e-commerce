
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

const Login = () => {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please enter email and password.')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setError('Please enter a valid email address.')
      return
    }

    // Demo login only — authentication is not connected yet.
    navigate('/profile')
  }

  const inputClass =
    'w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold'

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg sm:p-9">

        {/* Logo and Heading */}
        <div className="mb-8 text-center">
          <Link to="/" className="text-3xl font-bold text-brand-navy">
            Velora<span className="text-brand-gold">.</span>
          </Link>

          <h1 className="mt-5 text-2xl font-bold text-brand-navy">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Login to your Velora account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`${inputClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-brand-gold hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-brand-navy py-3.5 font-semibold text-white transition hover:bg-brand-gold"
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-brand-gold hover:underline"
          >
            Create Account
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login
