import React, { useEffect, useState } from 'react';
import { getProducts, getCategories, getProductsByCategory } from '../services/api';
import ProductCard from '../components/ProductCard';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
        fetchProducts();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(response.data);
        } catch (error) {
            console.error("Error fetching categories", error);
        }
    };

    const fetchProducts = async (categoryId = null) => {
        setLoading(true);
        try {
            const response = categoryId
                ? await getProductsByCategory(categoryId)
                : await getProducts();
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching products", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryClick = (categoryId) => {
        setSelectedCategory(categoryId);
        fetchProducts(categoryId);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-serif font-bold text-center mb-8 text-accent">Our Menu</h1>

            <div className="flex justify-center space-x-4 mb-8 overflow-x-auto">
                <button
                    onClick={() => handleCategoryClick(null)}
                    className={`px-4 py-2 rounded-full ${selectedCategory === null ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                    All
                </button>
                {categories.map(category => (
                    <button
                        key={category.id}
                        onClick={() => handleCategoryClick(category.id)}
                        className={`px-4 py-2 rounded-full whitespace-nowrap ${selectedCategory === category.id ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                    >
                        {category.name}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="text-center text-xl">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductList;
