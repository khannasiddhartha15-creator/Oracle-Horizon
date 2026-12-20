
import React, { useState, useEffect } from "react";
import {
  GraduationCap,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/Logo.png";

const STUDENT_PORTAL_URL = "https://oraclehorizon.graphy.com/s/community";

const navLinks = [
  { name: "Courses", href: "#courses" },
  { name: "Why Oracle Horizon", href: "#curriculum" },
  { name: "Our Instructor", href: "#instructors" },
  { name: "Testimonials", href: "#testimonials" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 30);

      if (currentScrollY < 80 || currentScrollY < lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: isVisible || isMobileMenuOpen ? 0 : "-110%",
          opacity: 1,
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{
          backgroundColor: isScrolled
            ? "rgba(5, 5, 5, 0.96)"
            : "rgba(5, 5, 5, 0.72)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
        className="fixed top-0 left-0 w-full z-50 border-b border-[#d4af37]/30 shadow-[0_4px_30px_rgba(212,175,55,0.10)]"
      >
        {/* Golden top glow */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#fcf6ba] to-transparent opacity-80" />

        <div className="relative max-w-[1600px] mx-auto px-5 sm:px-7 md:px-10 lg:px-14">
          <div className="flex items-center justify-between min-h-[100px] md:min-h-[125px]">

            {/* LOGO */}
            <a
              href="/"
              onClick={closeMobileMenu}
              className="relative flex items-center flex-shrink-0 z-10"
            >
              <div className="absolute inset-0 bg-[#d4af37]/10 blur-2xl rounded-full scale-75" />

              <motion.img
                src={logo}
                alt="Oracle Horizon Academy"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  scale: [1, 1.025, 1],
                }}
                transition={{
                  opacity: { duration: 0.5 },
                  scale: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="relative h-[82px] sm:h-[95px] md:h-[112px] lg:h-[120px] w-auto max-w-none object-contain flex-shrink-0 drop-shadow-[0_0_15px_rgba(212,175,55,0.35)]"
              />
            </a>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden md:flex items-center gap-6 lg:gap-9">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-white/90 hover:text-[#fcf6ba] text-[13px] lg:text-sm font-semibold tracking-wide transition-colors duration-300 group whitespace-nowrap"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#d4af37] group-hover:w-full transition-all duration-300" />
                </a>
              ))}

              {/* STUDENT PORTAL */}
              <a
                href={STUDENT_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-2 px-5 lg:px-6 py-3 rounded-full border border-[#d4af37]/70 bg-[#d4af37]/10 text-[#fcf6ba] text-xs lg:text-sm font-bold tracking-wider hover:bg-[#d4af37] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.12)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] whitespace-nowrap"
              >
                <GraduationCap size={17} />
                STUDENT PORTAL
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative z-[70] flex items-center justify-center w-11 h-11 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 text-[#fcf6ba] hover:bg-[#d4af37]/20 transition-all"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* GOLDEN BOTTOM LINE */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
      </motion.nav>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] md:hidden bg-[#050505] overflow-y-auto"
          >
            {/* Background glow */}
            <div className="absolute top-[-100px] right-[-80px] w-[300px] h-[300px] bg-[#d4af37]/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-100px] left-[-80px] w-[300px] h-[300px] bg-[#d4af37]/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative min-h-full flex flex-col items-center justify-center px-7 py-28">

              {/* Mobile logo */}
              <motion.img
                src={logo}
                alt="Oracle Horizon Academy"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="h-[105px] sm:h-[125px] w-auto max-w-[90%] object-contain mb-12 drop-shadow-[0_0_20px_rgba(212,175,55,0.35)]"
              />

              {/* Mobile links */}
              <div className="flex flex-col items-center gap-8 w-full">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={closeMobileMenu}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="font-['Cinzel'] text-xl sm:text-2xl text-white hover:text-[#fcf6ba] tracking-wider transition-colors duration-300"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              {/* Mobile student portal */}
              <motion.a
                href={STUDENT_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12 inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] to-[#fcf6ba] text-black font-bold text-sm tracking-widest shadow-[0_0_25px_rgba(212,175,55,0.3)]"
              >
                <GraduationCap size={19} />
                STUDENT PORTAL
                <ArrowUpRight size={17} />
              </motion.a>

              {/* Bottom tagline */}
              <div className="mt-14 flex items-center gap-3 text-[#d4af37]/70">
                <Sparkles size={14} />
                <span className="font-['Cinzel'] text-xs tracking-[0.3em]">
                  LEARN. EVOLVE. EMPOWER.
                </span>
                <Sparkles size={14} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
