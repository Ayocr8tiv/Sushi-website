import React from 'react';
import { FaStar } from 'react-icons/fa';

const MenuSection = () => {
  return (
    <>
      {/* Section Header */}
      <div className="text-center mt-16 sm:mt-20 lg:mt-[100px] px-4">
        <div className="flex gap-2 sm:gap-3 justify-center">
          <div className="text-lg sm:text-xl lg:text-[20px] font-greavibes">Special</div>
          <div className="text-lg sm:text-xl lg:text-[20px] font-greavibes">Menu</div>
        </div>

        <div className="text-2xl sm:text-3xl lg:text-[40px] text-[#F3D382] font-serif mt-2">
          Today’s Special
        </div>

        <div className="text-sm sm:text-base lg:text-[18px] font-sans my-4 text-gray-300 max-w-2xl mx-auto">
          Special menu oftenly comes different everyday, <br className="hidden sm:block" />
          this is our special food for today
        </div>
      </div>

      {/* Cards Section */}
      <div className="
  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
  mt-12 gap-3 lg:gap-0 px-6 md:px-12 lg:px-20 xl:px-32 2xl:px-48
  max-w-[1600px] mx-auto
">
        {[
          { title: "Tuna Sushi", img: "/images/Mask group.png", bg: "bg-[#2A2A2A]" },
          { title: "Salmon Sushi", img: "/images/Mask group (1).png", bg: "bg-[#1E1E1E]" },
          { title: "Just Sushi", img: "/images/Mask group (2).png", bg: "bg-[#2A2A2A]" }
        ].map((item, i) => (
          <div key={i} className={`${item.bg} shadow-md shadow-[#78622d] `}>
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-60 sm:h-72 object-cover"
            />

            {/* Content */}
            <div className="p-6 flex flex-col items-center text-center">
              <h3 className="text-[#F3D382] text-lg sm:text-xl lg:text-[20px] font-cinzel font-bold mb-2 uppercase">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base lg:text-[18px] font-sans mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut imperdiet lectus.
              </p>

              {/* Stars */}
              <div className="flex justify-center gap-1 text-[#F5BE32] mb-6">
                {Array(5).fill(0).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Button */}
              <button className="border uppercase font-cormorant font-semibold 
                           w-[150px] sm:w-[170px] lg:w-[190px] 
                           h-[42px] sm:h-[45px] lg:h-[49px] 
                           border-[#F5BE32] px-4 sm:px-6 py-2 
                           shadow-lg shadow-[#78622d] text-[#F5BE32] 
                           text-sm sm:text-base flex items-center justify-center gap-2 
                           hover:bg-[#F5BE32] hover:text-black transition duration-300">
                Order Now <span className="w-6 h-[1px] bg-[#F5BE32]"></span>
              </button>
            </div>
          </div>
        ))}
      </div>



    </>
  );
};

export default MenuSection;
