import React from 'react'

const EventSection = () => {
  return (
    <>
<div className="text-center mt-[60px] md:mt-[100px] mb-[40px] md:mb-[50px] px-4">
  {/* Choose Your Event */}
  <div className="flex flex-wrap gap-2 justify-center">
    <div className="text-[16px] sm:text-[18px] font-greavibes">Choose</div>
    <div className="text-[16px] sm:text-[18px] font-greavibes">Your</div>
    <div className="text-[16px] sm:text-[18px] font-greavibes">Event</div>
  </div>

  {/* Heading */}
  <div className="text-[28px] sm:text-[40px] text-[#F3D382] font-serif mt-2">
    Dining Events
  </div>

  {/* Description */}
  <div className="text-[14px] sm:text-[18px] font-sans my-[12px] sm:my-[16px] text-gray-300">
    We provide dining event for your special day <br className="hidden sm:block" />
    with your important people
  </div>

  {/* Buttons */}
  <div className="flex flex-col sm:flex-row gap-4 sm:space-x-[20px] justify-center items-center">
    <button className="w-[181px] h-[45px] sm:h-[50px] bg-[#F5BE32] text-black text-[16px] sm:text-[20px] cursor-pointer ">
      Private Events
    </button>
    <button className="w-[181px] h-[45px] sm:h-[50px] border border-[#D9D9D9] text-white text-[16px] sm:text-[20px] hover:bg-[#F5BE32] hover:border-none hover:text-black cursor-pointer">
      Corporate Events
    </button>
  </div>
</div>


      <div className=''>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-center px-4">
          {/* Text */}
          <div className="text-center md:text-left">
            <h1 className="text-[28px] md:text-[45px] font-bold font-cinzel text-[#F3D382]">
              $500 <span className="text-[16px] md:text-[20px]">Fine Dining</span>
            </h1>
            <h1 className="text-[16px] md:text-[20px] font-medium text-[#D9D9D9] mt-2">
              Bottle of Champagne <br />
              Fine Sushi Tower For 2+ <br />
              Dessert
            </h1>
          </div>

          {/* Image */}
          <div>
            <img src="/images/Group 42.png" alt="" className="w-full md:w-[820px]" />
          </div>
        </div>


        <div className="flex flex-col md:flex-row gap-8 justify-center items-center px-4">
          {/* Image */}
          <div className="w-full md:w-auto flex justify-center">
            <img
              src="/images/Group 43.png"
              alt="Gold Dining"
              className="w-full max-w-[400px] md:max-w-[820px]"
            />
          </div>

          {/* Text */}
          <div className="text-center md:text-right">
            <h1 className="font-bold font-cinzel text-[#F3D382] text-[22px] md:text-[20px]">
              Gold Dining <span className="text-[32px] md:text-[45px]">$1000</span>
            </h1>
            <h1 className="text-[16px] md:text-[20px] font-medium text-[#D9D9D9] mt-2">
              Bottle of Champagne <br />
              Secret Menu Sushi For 2+ <br />
              Dessert
            </h1>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-center px-4">
          {/* Text */}
          <div className="text-center md:text-left">
            <h1 className="text-[28px] md:text-[45px] font-bold font-cinzel text-[#F3D382]">
              $1500 <span className="text-[16px] md:text-[20px]">Royalty Dining</span>
            </h1>
            <h1 className="text-[16px] md:text-[20px] font-medium text-[#D9D9D9] mt-2">
              Bottle of Luxury Champagne <br />
              Special Menu Sushi For 2+ <br />
              Royal Dessert
            </h1>
          </div>

          {/* Image */}
          <div>
            <img src="/images/Group 44.png" alt="" className="w-full md:w-[820px]" />
          </div>
        </div>

      </div>
    </>
  )
}

export default EventSection
