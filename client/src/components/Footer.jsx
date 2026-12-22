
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

const Footer = () => {
  const prefersReducedMotion = useReducedMotion();

  const footerLinks = {
    Explore: [
      { name: "Our Courses", href: "#courses" },
      { name: "Free Ebook", href: "/free-ebook" },
      { name: "Blog", href: "/blog" },
      { name: "FAQs", href: "/faq" },
    ],
    "Quick Links": [
      { name: "About Us", href: "https://oraclehorizon.graphy.com/n/pages/aboutus" },
      { name: "Contact Us", href: "https://oraclehorizon.graphy.com/contactus" },
      { name: "We're Hiring", href: "https://oraclehorizon.graphy.com/contactus" },
      { name: "Privacy Policy", href: "https://oraclehorizon.graphy.com/privacypolicy" },
      { name: "Terms & Conditions", href: "https://oraclehorizon.graphy.com/termsofuse" },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com/", label: "Instagram" },
    { icon: Facebook, href: "https://facebook.com/", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/", label: "Twitter" },
    { icon: Youtube, href: "https://youtube.com/", label: "YouTube" },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-[#050505] text-white">
      {/* Ambient golden glow */}
      <div className="pointer-events-none absolute -top-40 left-[12%] h-[450px] w-[450px] rounded-full bg-amber-400/20 blur-[150px]" />
      <div className="pointer-events-none absolute right-[-120px] top-[20%] h-[450px] w-[450px] rounded-full bg-yellow-500/15 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-[-180px] left-[35%] h-[400px] w-[400px] rounded-full bg-orange-400/10 blur-[150px]" />

      {/* Animated glare */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="pointer-events-none absolute inset-y-0 -left-1/2 z-0 w-[35%] skew-x-[-25deg] bg-gradient-to-r from-transparent via-yellow-100/25 to-transparent"
            animate={{ x: ["0%", "450%"] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatDelay: 1.5,
              ease: "linear",
            }}
          />

          <motion.div
            className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-200 to-transparent shadow-[0_0_25px_5px_rgba(255,193,7,0.7)]"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-8 pt-16 sm:px-10 lg:px-12">
        {/* Footer columns */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/20 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      filter: [
                        "drop-shadow(0 0 6px rgba(255,200,80,0.3))",
                        "drop-shadow(0 0 24px rgba(255,200,80,0.8))",
                        "drop-shadow(0 0 6px rgba(255,200,80,0.3))",
                      ],
                    }
              }
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mb-5 inline-block"
            >
              <img
                src={logo}
                alt="Oracle Horizon"
                className="h-24 w-auto max-w-[260px] object-contain brightness-0 invert sm:h-28"
              />
            </motion.div>

            <p className="max-w-sm font-['Inter'] text-[15px] font-medium leading-7 tracking-[0.2px] text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.25)]">
              Unlock the mysteries of tarot with our comprehensive courses.
              Transform your life through the ancient art of card reading.
            </p>

            {/* Social icons */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={
                    prefersReducedMotion ? {} : { y: -5, scale: 1.12 }
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/[0.06] text-white shadow-[0_0_12px_rgba(255,255,255,0.08)] transition-all duration-300 hover:border-amber-300 hover:bg-amber-300/15 hover:text-amber-200 hover:shadow-[0_0_22px_rgba(255,193,7,0.65)]"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-6 font-['Poppins'] text-lg font-semibold tracking-wide text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                {heading}
              </h3>

              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 font-['Inter'] text-[14px] font-medium text-white transition-all duration-300 hover:translate-x-1 hover:text-amber-200 hover:drop-shadow-[0_0_8px_rgba(255,193,7,0.8)]"
                    >
                      {link.name}
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 transition-all duration-300 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-['Poppins'] text-lg font-semibold tracking-wide text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
              Get In Touch
            </h3>

            <div className="space-y-5">
              <ContactLink
                icon={<Mail size={18} />}
                text="Oraclehorizon12@gmail.com"
                href="mailto:Oraclehorizon12@gmail.com"
              />

              <ContactLink
                icon={<Phone size={18} />}
                text="8882175981"
                href="tel:+918882175981"
              />

              <ContactLink
                icon={<MapPin size={18} />}
                text="B-4 / 132, Paschim Vihar, New Delhi"
                href="https://www.google.com/maps/search/?api=1&query=Paschim+Vihar+New+Delhi"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-['Inter'] text-sm font-medium text-white">
            © {new Date().getFullYear()} Oracle Horizon. All Rights Reserved.
          </p>

          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    textShadow: [
                      "0 0 4px rgba(255,193,7,0.3)",
                      "0 0 15px rgba(255,193,7,0.9)",
                      "0 0 4px rgba(255,193,7,0.3)",
                    ],
                  }
            }
            transition={{ duration: 2.5, repeat: Infinity }}
            className="flex items-center gap-2 font-['Poppins'] text-sm font-medium text-white"
          >
            <Sparkles size={15} className="text-amber-200" />
            Designed for the Seekers
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

const ContactLink = ({ icon, text, href }) => (
  <a
    href={href}
    className="group flex items-start gap-3 text-white transition-all duration-300 hover:text-amber-200"
  >
    <span className="mt-0.5 shrink-0 text-amber-200 drop-shadow-[0_0_8px_rgba(255,193,7,0.7)] transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(255,193,7,1)]">
      {icon}
    </span>

    <span className="break-words font-['Inter'] text-sm font-medium leading-6 text-white transition-all duration-300 group-hover:text-amber-100">
      {text}
    </span>
  </a>
);

export default Footer;
