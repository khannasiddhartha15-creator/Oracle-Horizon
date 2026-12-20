
import { CheckCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

import instructorImage from '../../assets/Instructor_img.png';

const expertise = [
  'Tarot Reading & Interpretation',
  'Vastu Shastra',
  'Energy Healing',
  'Spiritual Guidance',
  'Intuitive Development',
  'Practical Spiritual Learning',
];

export const Instructor = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="instructors"
      aria-labelledby="instructor-heading"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:py-24"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -top-20 right-0 size-80 rounded-full bg-purple-900/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">

        {/* INSTRUCTOR IMAGE */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 25, scale: 0.97 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mx-auto w-full max-w-[250px] sm:max-w-[300px] lg:max-w-[390px]"
        >
          <div className="group relative">

            {/* IMAGE GLOW */}
            <div className="pointer-events-none absolute -inset-3 rounded-[30px] bg-gold-main/10 opacity-50 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />

            {/* IMAGE FRAME */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-gold-main/30 bg-[#0d0c09] shadow-[0_15px_50px_rgba(0,0,0,0.4)]">

              <motion.img
                src={instructorImage}
                alt="Bhawna Sahni, Co-Founder of Oracle Horizon Academy"
                loading="lazy"
                className="size-full object-cover object-center"
                whileHover={
                  shouldReduceMotion ? {} : { scale: 1.04 }
                }
                transition={{
                  duration: 0.7,
                  ease: 'easeOut',
                }}
              />

              {/* IMAGE OVERLAY */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              {/* GOLD ACCENT */}
              <div className="absolute bottom-0 left-1/2 h-[2px] w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-main to-transparent" />
            </div>

            {/* DECORATIVE CORNER */}
            <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 size-20 rounded-2xl border border-gold-main/25 sm:size-28" />

          </div>
        </motion.div>

        {/* INSTRUCTOR DETAILS */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.8,
            delay: 0.1,
          }}
          className="min-w-0 space-y-5 sm:space-y-6"
        >

          {/* INTRODUCTION */}
          <div className="text-center lg:text-left">
            <p className="mb-2 font-['Cinzel'] text-[10px] font-bold uppercase tracking-[0.3em] text-gold-main">
              MEET YOUR INSTRUCTOR
            </p>

            <h2
              id="instructor-heading"
              className="shimmer-gold font-['Cinzel'] text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            >
              Bhawna Sahni
            </h2>

            <p className="mt-2 text-sm font-semibold text-gold-bright/80 sm:text-base">
              Co-Founder – Oracle Horizon Academy
            </p>

            <div className="mx-auto mt-4 h-px w-14 bg-gold-main/50 lg:mx-0" />
          </div>

          {/* BIOGRAPHY */}
          <div className="space-y-2.5 text-left text-sm leading-6 text-white/65 sm:text-base sm:leading-7">
            <p>
              With over 13 years of experience in the field of Tarot,
              spirituality and energy sciences, Bhawna Sahni brings a wealth
              of knowledge, practical wisdom and hands-on experience to
              the world of spiritual learning.
            </p>

            <p>
              Her journey is driven by a passion for helping individuals
              understand energies, develop their intuition and discover
              the deeper wisdom of ancient spiritual sciences.
            </p>

            <p>
              Through her teachings, she aims to make Tarot and Vastu
              easy to understand, practical to apply and meaningful
              in everyday life.
            </p>
          </div>

          {/* EXPERTISE */}
          <div>
            <div className="mb-3 text-center lg:text-left">
              <p className="font-['Cinzel'] text-lg font-bold text-gold-bright sm:text-xl">
                Her Expertise
              </p>

              <p className="mt-0.5 text-xs text-white/40 sm:text-sm">
                Areas of knowledge and guidance
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-2">
              {expertise.map((skill, index) => (
                <motion.li
                  key={skill}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 12 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion
                      ? 0
                      : index * 0.06,
                  }}
                  className="flex min-h-[46px] items-center gap-2.5 rounded-lg border border-gold-main/15 bg-white/[0.025] px-3 py-2 text-left text-xs leading-relaxed text-white/75 transition-all duration-300 hover:border-gold-main/40 hover:bg-gold-main/[0.07] sm:text-sm"
                >
                  <CheckCircle
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-gold-main"
                  />

                  <span>{skill}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* CLOSING MESSAGE - DESKTOP AND TABLET ONLY */}
          <p className="hidden text-left text-sm leading-6 text-white/65 sm:block sm:text-base sm:leading-7">
            As the Co-Founder of Oracle Horizon Academy, Bhawna is dedicated
            to empowering aspiring learners with the knowledge, confidence
            and skills to explore their spiritual journey and turn their
            passion into expertise.
          </p>

          {/* INSTRUCTOR QUOTE */}
          <div className="rounded-r-xl border-l-2 border-gold-main/60 bg-gold-main/[0.04] px-4 py-4 sm:px-5 sm:py-5">
            <blockquote className="font-['Cormorant_Garamond'] text-lg leading-relaxed text-gold-bright italic sm:text-xl">
              “Knowledge gives you the foundation, intuition gives you
              the direction, and practice helps you master the art.”
            </blockquote>

            <p className="mt-3 font-['Cinzel'] text-[10px] font-bold tracking-[0.2em] text-gold-main">
              LEARN. EVOLVE. EMPOWER.
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
