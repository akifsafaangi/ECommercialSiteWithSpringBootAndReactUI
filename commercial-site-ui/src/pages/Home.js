import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getAllProducts, addToCart } from '../services/api';
import { useAuth } from "../context/AuthContext";

const ProductList = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getAllProducts().then(setProducts).catch(console.error);
    }, []);

    const handleAddToCart = async (product) => {
        if (user) {
            try {
                await addToCart(product.id, 1);
                alert("Ürün sepete eklendi!");
            } catch (err) {
                console.error("API sepete ekleme hatası:", err);
            }
        } else {
            const cart = JSON.parse(localStorage.getItem("cart")) || { items: [] };
            const existingItem = cart.items.find(item => item.product.id === product.id);

            if (existingItem) existingItem.quantity += 1;
            else cart.items.push({ product, quantity: 1 });

            localStorage.setItem("cart", JSON.stringify(cart));
            alert("Ürün sepete eklendi!");
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Ürünler</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={() => handleAddToCart(product)} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;
