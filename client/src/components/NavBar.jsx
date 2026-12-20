
import React, { useState, useEffect } from "react";
import { GraduationCap, Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/Logo.png";

const STUDENT_PORTAL_URL = "https://oraclehorizon.graphy.com/s/community";

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Courses", href: "#courses" },
    { name: "Curriculum", href: "#curriculum" },
    { name: "Instructors", href: "#instructors" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 50);

      if (isMobileMenuOpen) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* MAIN NAVIGATION */}
      <motion.nav
        initial={{ y: 0 }}
        animate={{
          y: isVisible || isMobileMenuOpen ? 0 : "-100%",
          backgroundColor: isScrolled
            ? "rgba(8, 6, 11, 0.94)"
            : "rgba(8, 6, 11, 0.28)",
          backdropFilter: isScrolled ? "blur(22px)" : "blur(8px)",
          borderBottom: isScrolled
            ? "1px solid rgba(212,175,55,0.28)"
            : "1px solid rgba(212,175,55,0.10)",
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 z-50 flex h-20 w-full items-center justify-between px-5 shadow-[0_8px_35px_rgba(0,0,0,0.25)] sm:px-8 md:h-24 md:px-12"
      >
        {/* NAVBAR GOLDEN LIGHT */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent" />

        {/* LOGO */}
        <a
          href="/"
          aria-label="Oracle Horizon Home"
          className="relative z-10 flex h-full w-32 shrink-0 items-center md:w-44"
        >
          <motion.img
            src={logo}
            alt="Oracle Horizon"
            animate={{
              filter: [
                "drop-shadow(0 0 5px rgba(212,175,55,0.15))",
                "drop-shadow(0 0 14px rgba(212,175,55,0.38))",
                "drop-shadow(0 0 5px rgba(212,175,55,0.15))",
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="max-h-[76px] w-full object-contain brightness-0 invert md:max-h-[88px]"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative py-3 font-['Manrope'] text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 transition-colors duration-300 hover:text-[#fcf6ba]"
            >
              {link.name}

              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-[#aa771c] via-[#fcf6ba] to-[#d4af37] shadow-[0_0_10px_rgba(212,175,55,0.8)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* DESKTOP STUDENT PORTAL */}
        <a
          href={STUDENT_PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden items-center gap-2.5 rounded-full border border-[#d4af37]/60 bg-gradient-to-r from-[#d4af37]/15 to-[#fcf6ba]/[0.05] px-5 py-3 font-['Manrope'] text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#fcf6ba] shadow-[0_0_15px_rgba(212,175,55,0.08)] transition-all duration-300 hover:border-[#fcf6ba] hover:bg-[#d4af37]/25 hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] lg:flex"
        >
          <GraduationCap
            size={17}
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
          />
          Student Portal
          <ArrowUpRight
            size={13}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#fcf6ba] transition-all duration-300 hover:bg-[#d4af37]/20 md:hidden"
        >
          <Menu size={23} />
        </button>
      </motion.nav>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#08060b]/[0.98] px-6 backdrop-blur-3xl"
          >
            {/* Background glows */}
            <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-[120px]" />

            {/* Gold top line */}
            <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent shadow-[0_0_20px_rgba(212,175,55,0.8)]" />

            {/* Close button */}
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMobileMenu}
              className="absolute right-7 top-7 flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/40 text-[#fcf6ba] transition-all duration-300 hover:rotate-90 hover:bg-[#d4af37]/15"
            >
              <X size={25} />
            </button>

            {/* Mobile logo */}
            <motion.img
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              src={logo}
              alt="Oracle Horizon"
              className="mb-12 h-24 max-w-[230px] object-contain brightness-0 invert drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]"
            />

            {/* Mobile links */}
            <div className="relative flex w-full max-w-sm flex-col items-center gap-7">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.09, duration: 0.35 }}
                  onClick={closeMobileMenu}
                  className="group relative py-2 font-['Cinzel'] text-xl font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:text-[#fcf6ba]"
                >
                  {link.name}

                  <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-[#aa771c] via-[#fcf6ba] to-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.8)] transition-all duration-300 group-hover:w-full" />
                </motion.a>
              ))}
            </div>

            {/* MOBILE STUDENT PORTAL */}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              href={STUDENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="mt-12 flex items-center gap-3 rounded-full border border-[#fcf6ba] bg-gradient-to-r from-[#d4af37] to-[#aa771c] px-8 py-4 font-['Manrope'] text-xs font-extrabold uppercase tracking-[0.14em] text-black shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(212,175,55,0.65)]"
            >
              <GraduationCap size={19} />
              Student Portal
              <ArrowUpRight size={15} />
            </motion.a>

            {/* Bottom decoration */}
            <div className="absolute bottom-10 flex items-center gap-3 font-['Cormorant_Garamond'] text-sm italic tracking-[0.2em] text-[#fcf6ba]/70">
              <Sparkles size={14} />
              Learn. Evolve. Empower.
              <Sparkles size={14} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
