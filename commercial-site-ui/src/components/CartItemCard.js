import React from 'react';

const CartItemCard = ({ item, onRemove }) => {
    return (
        <div className="border p-4 rounded-lg shadow-md mb-4">
            <h2 className="text-xl font-bold">{item.product.name}</h2>
            <p>Fiyat: {item.product.price} ₺</p>
            <p>Adet: {item.quantity}</p>
            <button
                onClick={() => onRemove(item.product.id)}
                className="bg-red-500 text-white px-4 py-2 rounded mt-4"
            >
                Sepetten Çıkar
            </button>
        </div>
    );
};

export default CartItemCard;
