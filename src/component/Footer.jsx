import React from 'react'

const Footer = () => {
  return (
    <div
      className="w-full min-h-[500px] md:min-h-[600px] lg:min-h-[700px] bg-cover bg-center flex flex-col items-center justify-center relative px-4 sm:px-6 md:px-8"
      style={{
        backgroundImage: `url('/images/Footer (1).png')`
      }}
    >
      {/* Overlay (optional for readability) */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl w-full">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[45px] leading-snug uppercase font-cinzel font-bold text-[#F3D382] mb-8">
          We ready to have you <br className="hidden sm:block" /> the best dining experiences
        </h2>

        {/* Location & Phone */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 text-sm sm:text-base md:text-lg mb-10 text-[#D9D9D9]">
          {/* Location */}
          <div className="flex items-start gap-3 text-center md:text-left">
            <img src="/images/map-pin-fill.svg" alt="Location" className="w-5 h-5 mt-1" />
            <p>
              Jendral Sudirman Street Pahoman <br />
              Bandar Lampung, Lampung, 35222
            </p>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-3 text-center md:text-left">
            <img src="/images/phone-fill.svg" alt="Phone" className="w-5 h-5 mt-1" />
            <div>
              <p>Call us:</p>
              <p className="font-semibold">+0721 471 285</p>
            </div>
          </div>
        </div>

        {/* Button */}
        <button className="bg-[#F5C542] font-cinzel text-black px-6 sm:px-8 py-2 sm:py-3 uppercase font-semibold hover:bg-yellow-600 transition">
          Reserve a Table
        </button>

        {/* Logo & Socials */}
        <div className="mt-4 sm:mt-20">
          {/* Logo */}
          <div className="mb-8">
            <img src="/images/logo 2.svg" alt="Logo" className="mx-auto w-[60px] sm:w-[72px]" />
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 sm:gap-12 mt-6 text-xs sm:text-sm uppercase tracking-wider text-white">
            <a href="#" className="hover:underline">Instagram</a>
            <a href="#" className="hover:underline">Twitter</a>
            <a href="#" className="hover:underline">Facebook</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
