// import React from "react";

// const Footer = () => {
//   return (
//     <footer className="bg-gray-900 text-gray-300 pt-10 pb-5">
//       <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

//         {/* ---------- Column 1 ---------- */}
//         <div>
//           <h3 className="text-white font-semibold text-lg mb-4">ShopEasy</h3>
//           <p className="text-sm">
//             Your one-stop shop for all trending products with fast delivery.
//           </p>
//         </div>

//         {/* ---------- Column 2 ---------- */}
//         <div>
//           <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
//           <ul className="space-y-2">
//             <li className="hover:text-white cursor-pointer">Home</li>
//             <li className="hover:text-white cursor-pointer">Shop</li>
//             <li className="hover:text-white cursor-pointer">About Us</li>
//             <li className="hover:text-white cursor-pointer">Contact</li>
//           </ul>
//         </div>

//         {/* ---------- Column 3 ---------- */}
//         <div>
//           <h3 className="text-white font-semibold text-lg mb-4">Customer Service</h3>
//           <ul className="space-y-2">
//             <li className="hover:text-white cursor-pointer">Return Policy</li>
//             <li className="hover:text-white cursor-pointer">Privacy Policy</li>
//             <li className="hover:text-white cursor-pointer">Shipping Info</li>
//             <li className="hover:text-white cursor-pointer">FAQ</li>
//           </ul>
//         </div>

//         {/* ---------- Column 4 ---------- */}
//         <div>
//           <h3 className="text-white font-semibold text-lg mb-4">Follow Us</h3>
//           <div className="flex gap-4 text-xl">
//             <i className="fa-brands fa-facebook hover:text-white cursor-pointer"></i>
//             <i className="fa-brands fa-instagram hover:text-white cursor-pointer"></i>
//             <i className="fa-brands fa-twitter hover:text-white cursor-pointer"></i>
//             <i className="fa-brands fa-youtube hover:text-white cursor-pointer"></i>
//           </div>
//         </div>
//       </div>

//       {/* ---------- Bottom Bar ---------- */}
//       <div className="text-center text-gray-400 text-sm mt-10 border-t border-gray-700 pt-5">
//         © {new Date().getFullYear()} ShopEasy — All Rights Reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 pb-5">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* Column 1 */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">ShopEasy</h3>
          <p className="text-sm">
            Your one-stop shop for all trending products with fast delivery.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Shop</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Customer Service</h3>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Return Policy</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Shipping Info</li>
            <li className="hover:text-white cursor-pointer">FAQ</li>
          </ul>
        </div>

        {/* Column 4 - Follow Us */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Follow Us</h3>
          <div className="flex flex-col gap-2 text-white">
            <a
              href="https://www.instagram.com/__karan_0_0_1__?igsh=a3B3ZWoxZDExdm5k"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 flex items-center gap-2"
            >
              <i className="fa-brands fa-instagram"></i> Instagram
            </a>
            <a
              href="https://www.facebook.com/share/1H4Nf93Twj/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 flex items-center gap-2"
            >
              <i className="fa-brands fa-facebook"></i> Facebook
            </a>
            <a
              href="https://www.linkedin.com/in/karan-kumar-1b6113329"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 flex items-center gap-2"
            >
              <i className="fa-brands fa-linkedin"></i> LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-gray-400 text-sm mt-10 border-t border-gray-700 pt-5">
        © {new Date().getFullYear()} ShopKart — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
