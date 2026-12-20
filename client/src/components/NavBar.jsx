
import React, { useState } from "react";
import {
  GraduationCap,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import logo from "../assets/Logo.png";

const STUDENT_PORTAL_URL = "https://oraclehorizon.graphy.com/s/community";

const navLinks = [
  { name: "Courses", href: "#courses" },
  { name: "Why Oracle Horizon", href: "#curriculum" },
  { name: "Our Instructor", href: "#instructors" },
  { name: "Testimonials", href: "#testimonials" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="relative w-full z-50 bg-[#050505]">

      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative flex items-center justify-between h-[82px] md:h-[88px]">

          {/* LOGO - LEFT */}
          <a
            href="/"
            onClick={closeMobileMenu}
            className="flex items-center flex-shrink-0 z-10"
          >
            <img
              src={logo}
              alt="Oracle Horizon Academy"
              className="h-[66px] sm:h-[72px] md:h-[78px] w-auto object-contain"
            />
          </a>

          {/* CENTER NAVIGATION */}
          <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center gap-6 xl:gap-9 whitespace-nowrap">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white font-semibold text-[13px] xl:text-sm tracking-wide hover:text-[#fcf6ba] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* STUDENT PORTAL - RIGHT */}
          <a
            href={STUDENT_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full border border-[#d4af37]/80 text-[#fcf6ba] text-xs xl:text-sm font-bold tracking-wide hover:bg-[#d4af37] hover:text-black transition-colors duration-200 whitespace-nowrap z-10"
          >
            <GraduationCap size={17} />
            STUDENT PORTAL
            <ArrowUpRight size={15} />
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden ml-auto flex items-center justify-center w-10 h-10 rounded-full border border-[#d4af37]/60 text-[#fcf6ba]"
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#050505] border-t border-[#d4af37]/30 px-6 py-7">
          <nav className="flex flex-col items-center gap-6">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                className="font-['Cinzel'] text-base text-white hover:text-[#fcf6ba] transition-colors"
              >
                {link.name}
              </a>
            ))}

            <a
              href={STUDENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#d4af37] text-black font-bold text-sm"
            >
              <GraduationCap size={18} />
              STUDENT PORTAL
              <ArrowUpRight size={16} />
            </a>

          </nav>
        </div>
      )}

      {/* SUBTLE GOLD BORDER */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent" />

    </header>
  );
};

export default Navbar;
