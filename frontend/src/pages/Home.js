import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="text-center">
            <div className="bg-cover bg-center h-96 flex flex-col justify-center items-center text-white"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)' }}>
                <h1 className="text-5xl font-serif font-bold mb-4 drop-shadow-lg">Welcome to Bakery Delights</h1>
                <p className="text-xl mb-8 drop-shadow-md">Freshly baked breads, pastries, and cakes made with love.</p>
                <Link to="/products" className="bg-primary text-white px-8 py-3 rounded-full text-lg font-bold hover:bg-secondary transition shadow-lg">
                    Shop Now
                </Link>
            </div>

            <div className="container mx-auto py-16 px-4">
                <h2 className="text-3xl font-serif font-bold text-accent mb-8">Why Choose Us?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-2 text-primary">Organic Ingredients</h3>
                        <p className="text-gray-600">We use only the finest organic ingredients sourced from local farmers.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-2 text-primary">Freshly Baked</h3>
                        <p className="text-gray-600">Our ovens are always running to ensure you get the freshest baked goods.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-2 text-primary">Handcrafted</h3>
                        <p className="text-gray-600">Every item is handcrafted by our expert bakers with attention to detail.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
