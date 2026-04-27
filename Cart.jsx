import { useEffect, useState } from "react";
import axios from "axios";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const user_id = 1;

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/store/cart/${user_id}/`)
      .then(res => setCart(res.data))
      .catch(err => console.log(err));
  }, []);

  const updateQty = (itemId, action) => {
    axios.post(
      `http://127.0.0.1:8000/api/store/cart/update/${itemId}/`,
      { action }
    ).then(() => {
      axios
        .get(`http://127.0.0.1:8000/api/store/cart/${user_id}/`)
        .then(res => setCart(res.data));
    });
  };

  const removeItem = (itemId) => {
    axios
      .delete(`http://127.0.0.1:8000/api/store/cart/remove/${itemId}/`)
      .then(() => {
        axios
          .get(`http://127.0.0.1:8000/api/store/cart/${user_id}/`)
          .then(res => setCart(res.data));
      });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map(item => (
        <div key={item.id} className="border p-4 mb-4 flex gap-4">
          <img
            src={`http://127.0.0.1:8000${item.product.image}`}
            width="100"
            alt={item.product.name}
          />

          <div>
            <h3 className="font-semibold">{item.product.name}</h3>
            <p>₹{item.product.price}</p>
            <p>Size: {item.product.size}</p>

            {/* Qty buttons */}
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => updateQty(item.id, "decrease")}
                className="px-3 py-1 border rounded"
              >
                −
              </button>

              <span className="font-semibold">{item.quantity}</span>

              <button
                onClick={() => updateQty(item.id, "increase")}
                className="px-3 py-1 border rounded"
              >
                +
              </button>
            </div>

            {/* Remove button */}
            <button
              onClick={() => removeItem(item.id)}
              className="mt-2 text-red-600 underline"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
