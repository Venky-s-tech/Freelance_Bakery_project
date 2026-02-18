import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';

const Navbar = () => {
    return (
        <nav className="bg-primary text-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-serif font-bold">Bakery Delights</Link>

                <div className="flex items-center space-x-6">
                    <Link to="/" className="hover:text-background transition">Home</Link>
                    <Link to="/products" className="hover:text-background transition">Menu</Link>
                    <Link to="/about" className="hover:text-background transition">About</Link>
                    <Link to="/contact" className="hover:text-background transition">Contact</Link>
                </div>

                <div className="flex items-center space-x-4">
                    <Link to="/cart" className="flex items-center hover:text-background transition">
                        <FaShoppingCart className="text-xl" />
                        <span className="ml-1">Cart</span>
                    </Link>
                    <Link to="/login" className="flex items-center hover:text-background transition">
                        <FaUser className="text-xl" />
                        <span className="ml-1">Login</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
