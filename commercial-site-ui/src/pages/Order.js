import React, { useState, useEffect } from 'react';
import { useAuth } from "../context/AuthContext";
import { getOrders } from '../services/api';

const OrderCart = ({ order }) => {
    return (
        <div className="border p-4 mb-4">
            <h3 className="font-semibold text-lg">Sipariş #{order.id}</h3>
            <ul className="mb-2">
                {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between">
                        <span>{item.productName} x{item.quantity}</span>
                        <span>{item.totalPrice} ₺</span>
                    </li>
                ))}
            </ul>
            <div className="font-semibold">
                Toplam: {order.items.reduce((total, item) => total + item.totalPrice, 0)} ₺
            </div>
        </div>
    );
};


const Order = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                if (user) {
                    const fetchedOrders = await getOrders();
                    setOrders(fetchedOrders);
                }
            } catch (error) {
                console.error("Error fetching orders:", error);
            }
        };

        fetchOrders();
    }, [user]);

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Siparişlerim</h1>
            {orders.length > 0 ? (
                orders.map(order => <OrderCart key={order.id} order={order} />)
            ) : (
                <p>Henüz siparişiniz yok.</p>
            )}
        </div>
    );
};

export default Order;
