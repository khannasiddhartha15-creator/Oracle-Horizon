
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

      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="w-full min-h-[100px] md:min-h-[115px] flex items-center">

          {/* LEFT: LOGO */}
          <a
            href="/"
            onClick={closeMobileMenu}
            className="flex items-center flex-shrink-0 mr-auto"
          >
            <img
              src={logo}
              alt="Oracle Horizon Academy"
              className="h-[78px] sm:h-[90px] md:h-[105px] w-auto object-contain"
            />
          </a>

          {/* RIGHT: DESKTOP MENU */}
          <nav className="hidden lg:flex items-center justify-end gap-6 xl:gap-9 ml-auto">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white font-semibold text-[13px] xl:text-sm tracking-wide whitespace-nowrap hover:text-[#fcf6ba] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}

            <a
              href={STUDENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#d4af37] text-[#fcf6ba] font-bold text-xs xl:text-sm tracking-wide whitespace-nowrap hover:bg-[#d4af37] hover:text-black transition-colors duration-200"
            >
              <GraduationCap size={18} />
              STUDENT PORTAL
              <ArrowUpRight size={15} />
            </a>

          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden ml-auto flex items-center justify-center w-11 h-11 rounded-full border border-[#d4af37]/60 text-[#fcf6ba]"
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#050505] border-t border-[#d4af37]/30 px-6 py-8">

          <nav className="flex flex-col items-center gap-7">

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
              className="mt-2 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#d4af37] text-black font-bold text-sm"
            >
              <GraduationCap size={18} />
              STUDENT PORTAL
              <ArrowUpRight size={16} />
            </a>

          </nav>
        </div>
      )}

      {/* GOLD DIVIDER */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />

    </header>
  );
};

export default Navbar;
