// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import FeaturedProducts from "../components/FeaturedProducts";

// export default function Home() {
//   const [username, setUsername] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("username");
//     if (storedUser) {
//       setUsername(storedUser);
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("username");
//     setUsername(null);
//     navigate("/login");
//   };

//   return (
//     <div className="flex flex-col justify-center items-center py-20 bg-gray-100 min-h-[60vh]">
//       <h1 className="text-4xl font-bold mb-6">Welcome to the Home Page!</h1>

//       {username ? (
//         <div className="text-center">
//           <p className="text-xl mb-4">
//             Logged in as: <span className="font-semibold">{username}</span>
//           </p>
//           <button
//             onClick={handleLogout}
//             className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
//           >
//             Logout
//           </button>
//         </div>
//       ) : (
//         <div className="text-center">
//           <p className="text-xl mb-4 text-red-500">You are not logged in.</p>
//           <button
//             onClick={() => navigate("/login")}
//             className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//           >
//             Go to Login
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FeaturedProducts from "../Components/FeaturedProducts";

export default function Home() {
  const [username, setUsername] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) {
      setUsername(storedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername(null);
    navigate("/login");
  };

  return (
    <div className="flex flex-col justify-center items-center py-10 bg-gray-100 min-h-screen">
      {/* <h1 className="text-4xl font-bold mb-6">Welcome to the Home Page!</h1> */}

      
      {/* Featured Products Section */}
      <FeaturedProducts />

    </div>
  );
}

