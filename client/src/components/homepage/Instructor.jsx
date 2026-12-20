
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

import instructorImage from '../../assets/Instructor_img.png';

const expertise = [
  'Tarot Reading & Interpretation',
  'Vastu Shastra',
  'Energy Healing',
  'Spiritual Guidance',
  'Intuitive Development',
  'Practical Spiritual Learning',
];

export const Instructor = () => (
  <section
    id="instructors"
    aria-labelledby="instructor-heading"
    className="relative overflow-hidden px-6 py-20 md:py-32"
  >
    {/* BACKGROUND GLOW */}
    <div className="pointer-events-none absolute top-0 right-0 size-125 bg-purple-900/5 blur-[120px]" />

    <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">

      {/* ANIMATED INSTRUCTOR IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: -50, scale: 0.94 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 1,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="mx-auto w-full max-w-100 lg:mx-0"
      >
        {/* FLOATING ANIMATION */}
        <motion.div
          animate={{
            y: [0, -7, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative"
        >
          {/* IMAGE FRAME */}
          <div className="group relative aspect-3/4 w-full overflow-hidden rounded-2xl border border-gold-main/25 bg-black shadow-[0_15px_60px_rgba(0,0,0,0.5)] transition-all duration-700 hover:border-gold-main/60 hover:shadow-[0_15px_60px_rgba(212,175,55,0.16)]">

            {/* SOFT GOLDEN GLOW */}
            <div className="pointer-events-none absolute -inset-1 z-20 rounded-2xl bg-gold-main/10 opacity-0 blur-xl transition-opacity duration-700 group-hover:opacity-100" />

            {/* INSTRUCTOR IMAGE */}
            <motion.img
              src={instructorImage}
              alt="Bhawna Sahni, Co-Founder of Oracle Horizon Academy"
              loading="lazy"
              className="relative z-10 size-full object-cover object-center"
              whileHover={{ scale: 1.055 }}
              transition={{
                duration: 0.8,
                ease: 'easeOut',
              }}
            />

            {/* IMAGE OVERLAY */}
            <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-30" />

            {/* GOLDEN BOTTOM ACCENT */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 z-30 h-[2px] w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-main to-transparent opacity-70 transition-all duration-700 group-hover:w-2/3" />

          </div>

          {/* DECORATIVE CORNER */}
          <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 size-28 rounded-2xl border border-gold-main/20 transition-transform duration-700 group-hover:translate-x-1 group-hover:translate-y-1" />
        </motion.div>
      </motion.div>

      {/* INSTRUCTOR DETAILS */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.9,
          delay: 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="space-y-8"
      >

        {/* INTRODUCTION */}
        <div>
          <h2
            id="instructor-heading"
            className="mb-3 font-['Cinzel'] text-xs font-bold tracking-[0.3em] text-gold-main uppercase"
          >
            Meet Your Instructor
          </h2>

          <h3 className="shimmer-gold font-['Cinzel'] text-3xl leading-tight font-bold md:text-5xl">
            Bhawna Sahni
          </h3>

          <p className="mt-3 text-sm font-semibold text-gold-bright/80 sm:text-base">
            Co-Founder – Oracle Horizon Academy
          </p>
        </div>

        {/* BIOGRAPHY */}
        <div className="space-y-4 leading-relaxed text-white/75">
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
          <h4 className="mb-4 font-['Cinzel'] text-xl font-bold text-gold-bright">
            Her Expertise
          </h4>

          <ul className="grid gap-3 sm:grid-cols-2">
            {expertise.map((skill, index) => (
              <motion.li
                key={skill}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="flex items-center gap-3 rounded-lg border border-gold-main/15 bg-gold-main/5 px-3 py-2.5 text-sm text-white/80 transition-all duration-300 hover:border-gold-main/40 hover:bg-gold-main/10"
              >
                <CheckCircle
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-gold-main"
                />
                {skill}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* CLOSING MESSAGE */}
        <p className="leading-relaxed text-white/75">
          As the Co-Founder of Oracle Horizon Academy, Bhawna is dedicated
          to empowering aspiring learners with the knowledge, confidence
          and skills to explore their spiritual journey and turn their
          passion into expertise.
        </p>

        {/* INSTRUCTOR QUOTE */}
        <div className="space-y-4 border-l-2 border-gold-main/50 pl-5">
          <blockquote className="font-['Cormorant_Garamond'] text-2xl leading-snug text-gold-bright italic">
            “Knowledge gives you the foundation, intuition gives you
            the direction, and practice helps you master the art.”
          </blockquote>

          <p className="font-['Cinzel'] text-xs font-bold tracking-widest text-gold-main">
            Learn. Evolve. Empower.
          </p>
        </div>

      </motion.div>
    </div>
  </section>
);
