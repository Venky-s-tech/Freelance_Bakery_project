import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="bg-white shadow-lg rounded-lg overflow-hidden transform hover:scale-105 transition duration-300">
            {/* Debugging Image Path */}
            {console.log('Product Image Path:', product.imageUrl)}
            <img
                src={product.imageUrl?.startsWith('http') ? product.imageUrl : `${window.location.origin}${product.imageUrl}`}
                alt={product.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                    console.error('Image Load Error:', product.name, e.target.src);
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/300?text=No+Image';
                }}
            />
            <div className="p-4">
                <Link to={`/products/${product.id}`}>
                    <h3 className="text-xl font-bold mb-2 text-accent hover:underline">{product.name}</h3>
                </Link>
                <p className="text-gray-600 mb-2 truncate">{product.description}</p>
                <div className="flex justify-between items-center mt-4">
                    <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="bg-primary text-white px-4 py-2 rounded-full hover:bg-secondary transition shadow-md"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
