/* eslint-disable react/prop-types */
import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl transition cursor-pointer">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-cover rounded-lg mb-3"
      />

      <h2 className="text-lg font-semibold text-gray-800">{product.title}</h2>

      <p className="text-gray-500 text-sm mb-2">
        {product.brand} - {product.category}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">
         ₹{product.price}
        </span>

        <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
