import React, { useState, useEffect } from "react";
import CartItemCard from "../components/CartItemCard";
import { getCart, removeFromCart, createOrder } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [cart, setCart] = useState({ items: [] });

    useEffect(() => {
        if (user) {
            getCart().then(setCart).catch(console.error);
        } else {
            const localCart = JSON.parse(localStorage.getItem("cart")) || { items: [] };
            setCart(localCart);
        }
    }, [user]);

    const handleRemove = async (productId) => {
        if (user) {
            await removeFromCart(productId);
            setCart(prev => ({
                ...prev,
                items: prev.items.filter(item => item.product.id !== productId),
            }));
        } else {
            const updatedItems = cart.items.filter(item => item.product.id !== productId);
            localStorage.setItem("cart", JSON.stringify({ items: updatedItems }));
            setCart({ items: updatedItems });
        }
    };

    const handleOrder = async () => {
        if (!user) return navigate("/auth/login");

        try {
            await createOrder();
            alert("Sipariş oluşturuldu!");
            setCart({ items: [] });
            localStorage.removeItem("cart");
            navigate("/orders");
        } catch (err) {
            console.error("Sipariş hatası:", err);
            alert("Sipariş oluşturulamadı.");
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Sepet</h1>
            {cart.items.length > 0 ? (
                <>
                    {cart.items.map(item => (
                        <CartItemCard key={item.product.id} item={item} onRemove={handleRemove} />
                    ))}
                    <button onClick={handleOrder} className="bg-green-500 text-white px-4 py-2 rounded mt-4">
                        Sipariş Ver
                    </button>
                </>
            ) : (
                <p className="text-gray-500 text-center text-lg mt-6">Sepetiniz boş</p>
            )}
        </div>
    );
};

export default Cart;
