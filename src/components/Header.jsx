
import { FaBars } from 'react-icons/fa'
import { IoClose } from 'react-icons/io5'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

import { useState } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from './SearchBar'

const Header = () => {

    const [menuOpen, setMenuOpen] = useState(false)

    const { cartCount } = useCart()
    const { wishlistItems } = useWishlist()

    return (
        <header className="bg-brand-navy flex flex-col items-center justify-center relative  text-white">

            <div className="w-full px-4 md:px-8 lg:px-12 py-5 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="text-3xl font-bold text-brand-gold">
                    VELORA.
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

                {/* User Actions */}
                <div className="hidden md:flex items-center gap-5">
                    <Link to="/login">Login</Link>
                    <Link to="/register">Sign Up</Link>
                    <Link to="/profile">Profile</Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-2xl"
                >
                    {menuOpen ? <IoClose size={32} /> : <FaBars size={22} />}
                </button>

            </div>


            {/* Second Row  */}

            <div className="  pr-3.5 w-full md:px- lg:8px py- border-t border-white/10 ">
                <SearchBar />
            </div>


            {/* Mobile Navigation */}
            {menuOpen && (
                <nav className="md:hidden flex flex-col items-center gap-4 bg-brand-navy pl-2.5  w-[30%] absolute left-0 top-full z-50  ">
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
                    <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
                    <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                    <Link to="/register" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                    <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
                </nav>
            )}

        </header>
    )
}

export default Header
