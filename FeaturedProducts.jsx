// import { useEffect, useState } from "react";
// import axios from "axios";

// function FeaturedProducts() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/store/featured-products/")
//       .then((res) => {
//         setProducts(res.data);
//       })
//       .catch((err) => {
//         console.log("API Error:", err);
//       });
//   }, []);

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Featured Products</h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {products.map((item) => (
//           <div
//             key={item.id}
//             className="bg-white shadow-md rounded-xl overflow-hidden border hover:shadow-xl transition"
//           >
//             <img
//               src={`http://127.0.0.1:8000/media/${item.image}`}
//               alt={item.name}
//               className="w-full h-64 object-cover"
//             />

//             <div className="p-6">
//               <h3 className="font-semibold text-lg">{item.name}</h3>
//               <p className="text-gray-700 font-bold mt-1">₹ {item.price}</p>

//               <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
//                 Add to Cart
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default FeaturedProducts;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/store/featured-products/")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log("API Error:", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Featured Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="bg-white shadow-md rounded-xl overflow-hidden border hover:shadow-xl transition"
          >
            {/* Image */}
            {item.image ? (
              <img
                src={`http://127.0.0.1:8000${item.image}`}
                alt={item.name}
                className="w-full h-64 object-cover"
              />
            ) : (
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                No Image
              </div>
            )}

            {/* Product Info */}
            <div className="p-6">
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-gray-700 font-bold mt-1">₹ {item.price}</p>

              <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
