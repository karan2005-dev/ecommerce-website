// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation, Pagination } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// const slides = [
//   {
//     id: 1,
//     title: "Summer Sale",
//     subtitle: "Up to 50% off",
//     image: "https://via.placeholder.com/1600x600.png?text=Slide+1",
//   },
//   {
//     id: 2,
//     title: "New Arrivals",
//     subtitle: "Latest trends",
//     image: "https://via.placeholder.com/1600x600.png?text=Slide+2",
//   },
// ];

// const HeroSlider = () => {
//   return (
//     <Swiper
//       modules={[Autoplay, Navigation, Pagination]}
//       slidesPerView={1}
//       navigation
//       pagination={{ clickable: true }}
//       autoplay={{ delay: 4000, disableOnInteraction: false }}
//       loop
//       className="w-full"
//     >
//       {slides.map((slide) => (
//         <SwiperSlide key={slide.id}>
//           <div
//             className="w-full h-96 md:h-[600px] bg-cover bg-center flex items-center justify-center text-white"
//             style={{ backgroundImage: `url(${slide.image})` }}
//           >
//             <div className="bg-black bg-opacity-40 p-6 rounded text-center">
//               <h2 className="text-3xl md:text-5xl font-bold">
//                 {slide.title}
//               </h2>
//               <p className="mt-2 text-lg md:text-2xl">{slide.subtitle}</p>
//               <button className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-medium">
//                 Shop Now
//               </button>
//             </div>
//           </div>
//         </SwiperSlide>
//       ))}
//     </Swiper>
//   );
// };

// export default HeroSlider;

// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation, Pagination } from "swiper/modules";

// // Import Swiper styles
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// const slides = [
//   {
//     id: 1,
//     title: "Mega Winter Sale",
//     subtitle: "Flat 50% OFF on all Jackets",
//     image:
//       "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=1600",
//   },
//   {
//     id: 2,
//     title: "New Fashion Arrivals",
//     subtitle: "Latest Trends · Premium Quality",
//     image:
//       "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=1600",
//   },
//   {
//     id: 3,
//     title: "Electronics Super Deals",
//     subtitle: "Smartphones · Laptops · Gadgets",
//     image:
//       "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1600",
//   },
// ];

// const HeroSlider = () => {
//   return (
//     <div className="w-full">
//       <Swiper
//         modules={[Autoplay, Navigation, Pagination]}
//         navigation
//         pagination={{ clickable: true }}
//         autoplay={{ delay: 3000 }}
//         loop
//         className="h-[500px] md:h-[600px]"
//       >
//         {slides.map((slide) => (
//           <SwiperSlide key={slide.id}>
//             <div
//               className="w-full h-full bg-cover bg-center relative"
//               style={{ backgroundImage: `url(${slide.image})` }}
//             >
//               {/* Overlay */}
//               <div className="absolute inset-0 bg-black/40"></div>

//               {/* Text Box */}
//               <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-5">
//                 <h2 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
//                   {slide.title}
//                 </h2>
//                 <p className="mt-3 text-lg md:text-2xl drop-shadow-md">
//                   {slide.subtitle}
//                 </p>

//                 <button className="mt-5 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-md text-lg font-semibold shadow-lg">
//                   Shop Now
//                 </button>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default HeroSlider;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    title: "Mega Winter Sale",
    subtitle: "Flat 50% OFF on all Jackets",
    image:
      "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: 2,
    title: "New Fashion Arrivals",
    subtitle: "Latest Trends · Premium Quality",
    image:
      "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: 3,
    title: "Electronics Super Deals",
    subtitle: "Smartphones · Laptops · Gadgets",
    image:
      "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1600",
  },
];

const HeroSlider = () => {
  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        className="h-[350px] sm:h-[400px] md:h-[500px]" // Chhoti height
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Text Box */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-5">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold drop-shadow-lg">
                  {slide.title}
                </h2>
                <p className="mt-2 text-sm sm:text-lg md:text-xl drop-shadow-md">
                  {slide.subtitle}
                </p>

                <button className="mt-4 bg-blue-600 hover:bg-blue-700 px-6 py-2 sm:px-8 sm:py-3 rounded-md text-sm sm:text-lg font-semibold shadow-lg">
                  Shop Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
