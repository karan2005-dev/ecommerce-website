// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function ProductDetail() {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     axios.get(`http://127.0.0.1:8000/api/store/products/${id}/`)
//       .then(res => setProduct(res.data))
//       .catch(err => console.log(err));
//   }, [id]);

//   if (!product) return <h2>Loading...</h2>;

//   return (
//     <div className="product-detail">
//       {product.image ? (
//         <img 
//           src={product.image.startsWith('http') ? product.image : `http://127.0.0.1:8000${product.image}`} 
//           alt={product.name} 
//           width="200" 
//         />
//       ) : (
//         <div style={{width: 200, height: 200, background: "#eee"}}>No Image</div>
//       )}
//       <h1>{product.name}</h1>
//       <p>Price: ₹{product.price}</p>
//       <p>Size: {product.size}</p>
//       <p>Color: {product.color}</p>
//       <p>{product.description}</p>
//       <button>Add to Cart</button>
//     </div>
//   );
// }
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false); // for button loading state

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/store/products/${id}/`)
      .then(res => setProduct(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const addToCart = () => {
    if (!product) return;

    setLoading(true);

    axios.post("http://127.0.0.1:8000/api/store/add-to-cart/", {
      user_id: 1,          // Replace with actual user ID from auth
      product_id: product.id,
      quantity: 1
    })
    .then(res => {
      alert("✅ Added to cart!");
    })
    .catch(err => {
      console.error(err);
      alert("❌ Failed to add to cart.");
    })
    .finally(() => setLoading(false));
  };

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="product-detail">
      {product.image ? (
        <img 
          src={product.image.startsWith('http') ? product.image : `http://127.0.0.1:8000${product.image}`} 
          alt={product.name} 
          width="200" 
        />
      ) : (
        <div style={{width: 200, height: 200, background: "#eee"}}>No Image</div>
      )}

      <h1>{product.name}</h1>
      <p>Price: ₹{product.price}</p>
      <p>Size: {product.size}</p>
      <p>Color: {product.color}</p>
      <p>{product.description}</p>

      <button onClick={addToCart} disabled={loading}>
        {loading ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}
