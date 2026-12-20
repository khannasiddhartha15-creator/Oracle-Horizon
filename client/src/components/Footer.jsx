
import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";
import logo from "../assets/Logo.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const reduceMotion = useReducedMotion();

  return (
    <footer className="relative isolate overflow-hidden border-t border-gold-main/20 bg-[#0f0814] px-6 pb-12">

      {/* TOP GOLDEN LIGHT SWEEP */}
      <div className="absolute inset-x-0 top-0 h-px overflow-hidden">
        <motion.div
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-gold-bright to-transparent"
          animate={reduceMotion ? {} : { x: ["-100%", "400%"] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* AMBIENT GOLDEN GLOW */}
      <div className="pointer-events-none absolute -top-36 left-1/4 h-80 w-80 rounded-full bg-gold-main/[0.09] blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-amber-500/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-gold-main/[0.04] blur-[100px]" />

      {/* SLOW MOVING GLARE */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -bottom-20 -left-1/2 z-0 w-1/3 rotate-[18deg] bg-gradient-to-r from-transparent via-gold-main/[0.035] to-transparent"
        animate={reduceMotion ? {} : { x: ["0%", "500%"] }}
        transition={{
          duration: 13,
          repeat: Infinity,
          repeatDelay: 4,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* LOGO */}
        <div className="relative mb-4 flex justify-start">
          <div className="pointer-events-none absolute -left-10 top-0 h-40 w-64 rounded-full bg-gold-main/[0.07] blur-[65px]" />

          <motion.img
            src={logo}
            alt="Oracle Horizon"
            className="relative h-35 w-auto object-contain sm:h-40 md:h-45 lg:h-50"
            style={{ filter: "brightness(0) invert(1)" }}
            animate={
              reduceMotion
                ? {}
                : {
                    filter: [
                      "brightness(0) invert(1) drop-shadow(0 0 2px rgba(212,175,55,0.05))",
                      "brightness(0) invert(1) drop-shadow(0 0 9px rgba(212,175,55,0.3))",
                      "brightness(0) invert(1) drop-shadow(0 0 2px rgba(212,175,55,0.05))",
                    ],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">

          {/* BRAND AND CONTACT */}
          <div className="lg:col-span-4">

            <p className="mb-8 max-w-sm font-['Cormorant_Garamond'] text-lg italic leading-relaxed text-white/50">
              Unlock the mysteries of tarot with our comprehensive courses.
              Transform your life through the ancient art of card reading.
            </p>

            <div className="space-y-4 border-t border-white/10 pt-6">

              <ContactLink
                icon={<Mail size={16} />}
                text="Oraclehorizon12@gmail.com"
                href="mailto:Oraclehorizon12@gmail.com"
              />

              <ContactLink
                icon={<Phone size={16} />}
                text="8882175981"
                href="tel:+918882175981"
              />

              <ContactLink
                icon={<MapPin size={16} />}
                text="B-4 / 132 Pachim Vihar, New Delhi"
              />

            </div>
          </div>

          {/* FOOTER NAVIGATION */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:col-span-8">

            <FooterSection title="Our Courses">
              <FooterLink text="Browse All Courses" href="#courses" />
            </FooterSection>

            <FooterSection title="Resources">
              <FooterLink text="Free E-book Sample" href="#hero" />
              <FooterLink text="Blog" href="#blog" />
              <FooterLink text="FAQ" href="#faq" />
            </FooterSection>

            <FooterSection title="Company">
              <FooterLink
                text={
                  <span className="flex items-center">
                    We are Hiring
                    <Sparkles size={13} className="ml-2 text-gold-main" />
                  </span>
                }
                href="#hiring"
              />
              <FooterLink text="About Us" href="#about" />
              <FooterLink
                text="Contact"
                href="mailto:Oraclehorizon12@gmail.com"
              />
              <FooterLink text="Privacy Policy" href="#privacy" />
              <FooterLink text="Terms of Service" href="#terms" />
            </FooterSection>

            {/* SOCIAL MEDIA */}
            <div className="space-y-6">
              <h4 className="font-['Cinzel'] text-xs font-black uppercase tracking-[0.3em] text-gold-bright">
                Follow Us
              </h4>

              <div className="flex flex-wrap gap-3">
                <SocialIcon
                  icon={<Instagram size={18} />}
                  href="https://instagram.com"
                />
                <SocialIcon
                  icon={<Twitter size={18} />}
                  href="https://twitter.com"
                />
                <SocialIcon
                  icon={<Youtube size={18} />}
                  href="https://youtube.com"
                />
                <SocialIcon
                  icon={<Facebook size={18} />}
                  href="https://facebook.com"
                />
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">

          <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            © {currentYear} Oracle Horizon. All rights reserved.
          </p>

          <div className="group flex cursor-pointer items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-main/50 transition-colors group-hover:text-gold-main">
              Designed for the Seekers
            </span>

            <div className="h-px w-8 bg-gold-main/30 transition-all group-hover:w-14 group-hover:bg-gold-main" />
          </div>

        </div>
      </div>
    </footer>
  );
};


// ==========================================
// REUSABLE FOOTER COMPONENTS
// ==========================================

const FooterSection = ({ title, children }) => (
  <div className="space-y-6">
    <h4 className="font-['Cinzel'] text-xs font-black uppercase tracking-[0.3em] text-gold-bright">
      {title}
    </h4>
    <ul className="space-y-4">{children}</ul>
  </div>
);


const FooterLink = ({ text, href }) => (
  <li>
    <a
      href={href || "#"}
      className="group inline-flex items-center gap-2 font-['Manrope'] text-[13px] text-white/45 transition-all duration-300 hover:translate-x-1 hover:text-gold-bright hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.45)]"
    >
      <span>{text}</span>
      <ArrowUpRight
        size={11}
        className="opacity-0 transition-opacity group-hover:opacity-100"
      />
    </a>
  </li>
);


const ContactLink = ({ icon, text, href }) => (
  <a
    href={href || "#"}
    className="group flex items-center gap-3 font-['Manrope'] text-sm font-light text-white/45 transition-all duration-300 hover:text-gold-bright"
  >
    <span className="text-gold-main/60 transition-all duration-300 group-hover:scale-110 group-hover:text-gold-bright group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.7)]">
      {icon}
    </span>
    <span>{text}</span>
  </a>
);


const SocialIcon = ({ icon, href }) => (
  <motion.a
    href={href || "#"}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -4, scale: 1.08 }}
    whileTap={{ scale: 0.94 }}
    className="relative flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-3 text-white/50 transition-all duration-300 hover:border-gold-main/50 hover:bg-gold-main/10 hover:text-gold-bright hover:shadow-[0_0_22px_rgba(212,175,55,0.16)]"
  >
    {icon}
  </motion.a>
);

export default Footer;
