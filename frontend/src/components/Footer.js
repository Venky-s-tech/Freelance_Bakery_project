import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-accent text-background py-8 mt-12">
            <div className="container mx-auto px-4 text-center">
                <p className="font-serif text-lg mb-4">Bakery Delights &copy; {new Date().getFullYear()}</p>
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Facebook</a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Twitter</a>
                </div>
                <p className="text-sm opacity-75">Freshly baked with love, every day.</p>
            </div>
        </footer>
    );
};

export default Footer;
