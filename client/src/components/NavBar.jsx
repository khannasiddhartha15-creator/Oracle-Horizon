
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

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="relative w-full z-50 bg-[#050505] border-b border-[#d4af37]/40">

      {/* Main Navbar */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="min-h-[100px] md:min-h-[120px] flex items-center justify-between gap-6">

          {/* Logo */}
          <a
            href="/"
            className="flex items-center flex-shrink-0"
            onClick={closeMobileMenu}
          >
            <img
              src={logo}
              alt="Oracle Horizon Academy"
              className="h-[78px] sm:h-[90px] md:h-[105px] w-auto max-w-none object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/90 hover:text-[#fcf6ba] text-sm font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Student Portal */}
          <a
            href={STUDENT_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-5 py-3 border border-[#d4af37]/70 rounded-full text-[#fcf6ba] text-sm font-bold tracking-wide hover:bg-[#d4af37] hover:text-black transition-colors duration-200 whitespace-nowrap"
          >
            <GraduationCap size={18} />
            STUDENT PORTAL
            <ArrowUpRight size={15} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex items-center justify-center w-11 h-11 border border-[#d4af37]/50 rounded-full text-[#fcf6ba]"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#080808] border-t border-[#d4af37]/30 px-6 py-8">

          <nav className="flex flex-col items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                className="font-['Cinzel'] text-base sm:text-lg text-white hover:text-[#fcf6ba] transition-colors"
              >
                {link.name}
              </a>
            ))}

            <a
              href={STUDENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#d4af37] text-black font-bold text-sm tracking-wide"
            >
              <GraduationCap size={18} />
              STUDENT PORTAL
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      )}

      {/* Subtle Gold Divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent" />

    </header>
  );
};

export default Navbar;
