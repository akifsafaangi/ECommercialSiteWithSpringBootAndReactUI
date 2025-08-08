import React from "react";

const ProductCard = ({ product, onAddToCart }) => {
    const handleAddToCart = () => {
        onAddToCart(product.id);
    };

    return (
        <div className="border rounded-lg shadow-md p-4 bg-white">
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600">{product.categoryName}</p>
            <p className="text-blue-500 font-bold">{product.price} ₺</p>
            <button
                onClick={handleAddToCart}
                className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
            >
                Sepete Ekle
            </button>
        </div>
    );
};

export default ProductCard;
