import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await getProductById(id);
                setProduct(response.data);
            } catch (error) {
                console.error("Error fetching product details", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="text-center py-10">Loading...</div>;
    if (!product) return <div className="text-center py-10">Product not found</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                    <img
                        src={product.imageUrl || 'https://via.placeholder.com/600'}
                        alt={product.name}
                        className="w-full rounded-lg shadow-lg"
                    />
                </div>
                <div className="md:w-1/2">
                    <h1 className="text-4xl font-serif font-bold mb-4 text-accent">{product.name}</h1>
                    <p className="text-gray-600 text-lg mb-6">{product.description}</p>
                    <p className="text-3xl font-bold text-primary mb-6">${product.price.toFixed(2)}</p>

                    <button
                        onClick={() => addToCart(product)}
                        className="bg-primary text-white px-8 py-3 rounded-full text-lg font-bold hover:bg-secondary transition shadow-md"
                    >
                        Add to Cart
                    </button>

                    <div className="mt-8">
                        <span className="text-gray-500">Category: {product.categoryId}</span>
                        {/* Ideally fetch category name or include it in Product DTO */}
                        <br />
                        <span className={`font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
