import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";

const Navbar = () => {
  const navRef = useRef();
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from(".navbar-container", {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".nav-link", {
        y: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        delay: 0.3,
      });

      gsap.from(".nav-button", {
        y: -10,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.8,
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className="absolute top-0 left-0 w-full z-10 mt-2 flex justify-between items-center 
                 px-4 sm:px-6 md:px-12 lg:px-[120px] py-4 navbar-container bg-transparent"
    >
      {/* Logo */}
      <div>
        <img src="/images/logo 2.svg" alt="Logo" className="" />
      </div>

      {/* Menu Links (Desktop) */}
      <div className="hidden md:flex gap-4 lg:gap-[31px] text-base md:text-lg lg:text-[18px] font-cormorant">
        <a href="" className="nav-link">MENU</a>
        <a href="" className="nav-link">FINE DINING</a>
        <a href="" className="nav-link">ABOUT</a>
        <a href="" className="nav-link">CONTACT</a>
      </div>

      {/* Reservation Button */}
      <div className="hidden md:flex">
        <div className="nav-button border-2 font-cormorant border-[#F5BE32] py-2 md:py-[13px] px-4 md:px-[22px] 
                        font-semibold text-[#F5BE32] flex items-center gap-2 text-sm md:text-[16px] 
                        cursor-pointer hover:border-amber-200 shadow-lg shadow-[#78622d] rounded-lg">
          RESERVATION <img src="/images/Line 1.svg" alt="" />
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex flex-col gap-1"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="w-6 h-0.5 bg-[#F5BE32]"></span>
        <span className="w-6 h-0.5 bg-[#F5BE32]"></span>
        <span className="w-6 h-0.5 bg-[#F5BE32]"></span>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-black/90 flex flex-col items-center gap-6 py-6 text-[#F5BE32] font-cormorant md:hidden">
          <a href="" className="nav-link cursor-pointer hover:text-white">MENU</a>
          <a href="" className="nav-link cursor-pointer hover:text-white">FINE DINING</a>
          <a href="" className="nav-link cursor-pointer hover:text-white">ABOUT</a>
          <a href="" className="nav-link cursor-pointer hover:text-white">CONTACT</a>
          <div className="nav-button border-2 border-[#F5BE32] py-2 px-6 font-semibold text-sm cursor-pointer hover:border-amber-200 shadow-md shadow-[#78622d]">
            RESERVATION
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
