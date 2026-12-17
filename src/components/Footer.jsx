
import { Link } from 'react-router-dom'
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaCreditCard,
  FaTruck,
  FaHeadset
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white">

      {/* Main Footer */}
      <div className="px-5 sm:px-8 lg:px-12 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold tracking-wider text-brand-gold">
              VELORA
            </h2>

            <p className="mt-4 text-gray-300 leading-7 text-sm">
              Discover quality products for your everyday lifestyle.
              Shop smarter with Velora and explore a world of essentials.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <a href="#" aria-label="Facebook" className="hover:text-brand-gold transition">
                <FaFacebookF size={18} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-brand-gold transition">
                <FaInstagram size={18} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-brand-gold transition">
                <FaTwitter size={18} />
              </a>
              <a href="https://www.youtube.com/feed/you" aria-label="YouTube" className="hover:text-brand-gold transition">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-brand-gold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-brand-gold transition">Home</Link></li>
              <li><Link to="/shop" className="hover:text-brand-gold transition">Shop</Link></li>
              <li><Link to="/about" className="hover:text-brand-gold transition">About</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition">Contact Us</Link></li>
              <li><Link to="/wishlist" className="hover:text-brand-gold transition">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-brand-gold transition">Shopping Cart</Link></li>
              <li><Link to="/profile" className="hover:text-brand-gold transition">My Account</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-brand-gold mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/shop" className="hover:text-brand-gold transition">Mobiles</Link></li>
              <li><Link to="/shop" className="hover:text-brand-gold transition">Fashion</Link></li>
              <li><Link to="/shop" className="hover:text-brand-gold transition">Shoes</Link></li>
              <li><Link to="/shop" className="hover:text-brand-gold transition">Watches</Link></li>
              <li><Link to="/shop" className="hover:text-brand-gold transition">Home & Living</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold text-brand-gold mb-5">
              Customer Support
            </h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-center gap-3">
                <FaTruck className="text-brand-gold shrink-0" />
                Shipping Information
              </li>
              <li className="flex items-center gap-3">
                <FaCreditCard className="text-brand-gold shrink-0" />
                Payment Options
              </li>
              <li className="flex items-center gap-3">
                <FaHeadset className="text-brand-gold shrink-0" />
                Customer Support
              </li>
            </ul>

            <p className="text-sm text-gray-300 mt-5">
              Email: support@velora.com
            </p>
          </div>

        </div>
      </div>


      {/* Developer Section */}
<div className="border-t border-white/15 py-8 px-5">
  <div className="flex flex-col items-center gap-3 text-center">

    <img
      src="/nitin-gour.JPG"
      alt="Nitin Gour"
      className="w-20 h-20 rounded-full object-cover border-2 border-brand-gold"
    />

    <div>
      <p className="text-xs tracking-widest text-brand-gold font-semibold">
        DESIGNED & DEVELOPED BY
      </p>

      <h3 className="text-xl font-bold mt-1">
        Nitin Gour
      </h3>

      <p className="text-sm text-gray-400 mt-1">
        Frontend Developer | React Developer
      </p>
    </div>

  </div>
</div>



      {/* Bottom Footer */}
      <div className="border-t border-white/15 px-5 sm:px-8 lg:px-12 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-400">

          <p>
            © {new Date().getFullYear()} Velora. All rights reserved.
          </p>

          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-brand-gold transition">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-brand-gold transition">
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>

    </footer>
  )
}

export default Footer
