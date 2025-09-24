import React from 'react'

const OurStory = () => {
  return (
    <>
      {/* Header Section */}
      <div className="text-center mt-12 md:mt-20 mb-10 md:mb-14 px-4">
        <div className="flex gap-2 justify-center">
          <div className="text-sm md:text-base font-greavibes">About</div>
          <div className="text-sm md:text-base font-greavibes">Us</div>
        </div>

        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] text-[#F3D382] font-serif mt-2">
          Our Story
        </div>

        <div className="text-sm sm:text-base md:text-lg font-sans my-4 text-gray-300">
          A journey for making successful luxury restaurant{" "}
          <br className="hidden md:block" />
          with the best services
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-[50px] max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 items-center lg:items-start mb-16 md:mb-24">
        
        {/* Images */}
        <div className="flex gap-4 lg:gap-6 w-full lg:w-1/2">
          <div className="w-1/2">
            <img
              src="/images/Mask group (6).png"
              alt="Story Image 1"
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-col gap-4 w-1/2">
            <img
              src="/images/Mask group (7).png"
              alt="Story Image 2"
              className="w-full h-auto"
            />
            <img
              src="/images/Mask group (8).png"
              alt="Story Image 3"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="text-center lg:text-left w-full lg:w-1/2">
          <p className="text-sm sm:text-base md:text-lg text-[#D9D9D9] leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
            feugiat urna id leo euismod rhoncus. Aliquam erat volutpat. Nulla id
            aliquam neque, at dignissim quam. Praesent et lacus accumsan,
            consequat nisl a, mattis sapien.
          </p>
          <p className="mt-6 text-sm sm:text-base md:text-lg text-[#D9D9D9] leading-relaxed">
            Nam sodales ullamcorper aliquet. Phasellus ut pretium libero, vitae
            imperdiet purus. Sed sed tincidunt velit. Aliquam vitae ipsum
            molestie, vehicula nisi quis, finibus leo.
          </p>

          <button className="border mt-8 md:mt-12 uppercase text-sm sm:text-base md:text-lg font-cormorant font-semibold w-[180px] sm:w-[200px] md:w-[250px] h-[45px] md:h-[49px] border-[#F5BE32] px-4 sm:px-6 py-2 shadow-lg shadow-[#78622d] text-[#F5BE32] flex items-center justify-center gap-2 hover:bg-[#F5BE32] hover:text-black transition duration-300 mx-auto lg:mx-0">
            More About Us <span className="w-6 h-[1px] bg-[#F5BE32]"></span>
          </button>
        </div>
      </div>
    </>
  )
}

export default OurStory
