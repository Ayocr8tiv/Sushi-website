import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const HeroSection = () => {
  const heroRef = useRef();

  useGSAP(() => {
    const ctx = gsap.context(() => {
     
      // Fancy staggered entrance for each word
      gsap.from(".hero-wrld", {
        x: (i) => (i % 2 === 0 ? -50 : 50), // alternate from left/right
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.3
      });

      // Title reveal
      gsap.from(".hero-title", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.8
      });

      // Description fade-up
      gsap.from(".hero-desc", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        delay: 1.2
      });

      // Button pop
      gsap.from(".hero-btn", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "elastic.out(1, 0.6)",
        delay: 1.6
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={heroRef}
      className="w-full h-screen bg-cover bg-center flex items-center justify-center text-center relative"
      style={{
        backgroundImage: `url('/images/Hero Section (1).png')`
      }}
    >
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 max-w-4xl">

         {/* Tagline */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-4">
          <p className="text-lg sm:text-xl md:text-2xl lg:text-[25px] font-greavibes tracking-wide hero-wrld">
            Best
          </p>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-[25px] font-greavibes tracking-wide hero-wrld">
            Sushi
          </p>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-[25px] font-greavibes tracking-wide hero-wrld">
            In
          </p>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-[25px] font-greavibes tracking-wide hero-wrld">
            Town
          </p>
        </div>

        <h1 className="hero-title font-bold text-[#F3D382] font-cinzel text-3xl sm:text-4xl md:text-5xl lg:text-[60px] leading-snug">
          TASTE THE RICH FLAVOR OF  <br className="hidden sm:block" /> HIGH QUALITY SUSHI
        </h1>

         {/* Description */}
        <p className="hero-desc text-sm sm:text-base md:text-lg lg:text-[20px] text-[#D9D9D9] mt-4 font-sans">
          We only use the five star quality for <br className="hidden sm:block" /> our menu, come and get
          the richness in <br className="hidden sm:block" /> every food we serve.
        </p>

        {/* Button */}
        <div className="flex justify-center mt-8">
          <div className="hero-btn w-[160px] sm:w-[180px] md:w-[200px] lg:w-[222px] h-[45px] md:h-[49px] font-cormorant bg-[#F5BE32] py-2 font-semibold text-black px-4 sm:px-[22px] flex items-center justify-center gap-2 sm:gap-[11px] text-sm md:text-[16px] cursor-pointer shadow-lg shadow-[#78622d] hover:bg-[#F3D382]">
            GO TO MENU <img src="/images/Line 1 (1).png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
