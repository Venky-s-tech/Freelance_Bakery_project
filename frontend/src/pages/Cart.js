import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h2 className="text-3xl font-serif font-bold mb-4">Your Cart is Empty</h2>
                <Link to="/products" className="text-primary hover:underline">Browse our Menu</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-serif font-bold mb-8 center">Your Cart</h1>
            <div className="bg-white rounded-lg shadow-md p-6">
                {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between border-b py-4">
                        <div className="flex items-center space-x-4">
                            <img src={item.imageUrl || 'https://via.placeholder.com/80'} alt={item.name} className="w-20 h-20 object-cover rounded" />
                            <div>
                                <h3 className="text-lg font-bold">{item.name}</h3>
                                <p className="text-gray-600">${item.price.toFixed(2)}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                className="w-16 border rounded p-1 text-center"
                            />
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}

                <div className="mt-8 flex justify-between items-center">
                    <button onClick={clearCart} className="text-gray-500 hover:text-red-500">Clear Cart</button>
                    <div className="text-right">
                        <p className="text-2xl font-bold">Total: ${total.toFixed(2)}</p>
                        <Link to="/checkout" className="inline-block mt-4 bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-secondary transition shadow-md">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
