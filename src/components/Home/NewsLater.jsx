
import { useState } from 'react'
import { FaEnvelope } from 'react-icons/fa'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!email.trim()) return

    setMessage('Thank you for your interest in Velora!')
    setEmail('')
  }

  return (
    <section className="bg-white px-4 py-16 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-brand-navy px-6 py-12 text-center sm:px-12">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-2xl text-brand-navy">
          <FaEnvelope />
        </div>

        <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-brand-gold">
          Stay Connected
        </p>

        <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
          Subscribe to Our Newsletter
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
          Get updates about new arrivals, latest collections
          and special offers from Velora.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="min-w-0 flex-1 rounded-md border border-white/20 bg-white px-4 py-3 text-sm text-brand-navy outline-none focus:ring-2 focus:ring-brand-gold"
          />

          <button
            type="submit"
            className="rounded-md bg-brand-gold px-7 py-3 font-semibold text-brand-navy transition hover:bg-white"
          >
            Subscribe
          </button>
        </form>

        {message && (
          <p className="mt-4 text-sm text-brand-gold">
            {message}
          </p>
        )}

        <p className="mt-5 text-xs text-gray-400">
          You can unsubscribe from updates at any time.
        </p>

      </div>
    </section>
  )
}

export default Newsletter
