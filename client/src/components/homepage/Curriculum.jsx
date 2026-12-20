
import { motion } from 'framer-motion';

import {
  GraduationCap,
  BookOpen,
  Compass,
  Sparkles,
  ShieldCheck,
  Heart,
  ArrowRight,
} from 'lucide-react';


// ==========================================
// WHY ORACLE HORIZON CONTENT
// ==========================================

const reasons = [
  {
    title: 'Experienced Guidance',
    label: 'LEARN WITH CONFIDENCE',
    desc: 'Learn from experienced practitioners who bring knowledge, perspective and guidance to your learning journey.',
    icon: GraduationCap,
    side: 'left',
  },
  {
    title: 'Structured Learning',
    label: 'A CLEAR LEARNING PATH',
    desc: 'Follow a thoughtfully structured journey that helps you build your understanding step by step, from foundational concepts to advanced learning.',
    icon: BookOpen,
    side: 'right',
  },
  {
    title: 'Practical Application',
    label: 'KNOWLEDGE BEYOND THEORY',
    desc: 'Explore practical techniques and real-life applications that help you understand how to use what you learn.',
    icon: Compass,
    side: 'left',
  },
  {
    title: 'Multiple Disciplines',
    label: 'EXPLORE DIFFERENT PATHS',
    desc: 'Discover the interconnected world of Tarot, Vastu, Crystals and spiritual guidance through dedicated learning experiences.',
    icon: Sparkles,
    side: 'right',
  },
  {
    title: 'Personal Growth',
    label: 'DISCOVER YOUR POTENTIAL',
    desc: 'Develop self-awareness, strengthen your intuition and build confidence as you explore your personal learning journey.',
    icon: Heart,
    side: 'left',
  },
  {
    title: 'Ethical Learning',
    label: 'KNOWLEDGE WITH RESPONSIBILITY',
    desc: 'Understand the importance of responsible practice, respect and a thoughtful approach to sharing spiritual knowledge.',
    icon: ShieldCheck,
    side: 'right',
  },
];


// ==========================================
// CURRICULUM / WHY ORACLE HORIZON SECTION
// ==========================================

export const Curriculum = () => {
  return (
    <section
      id="curriculum"
      className="relative overflow-hidden px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 md:pb-24"
    >

      {/* SECTION DIVIDER */}

      <div className="mx-auto mb-12 h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-main/20 to-transparent sm:mb-16" />


      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ================================== */}
        {/* SECTION HEADER */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center sm:mb-14"
        >

          <span className="font-['Cinzel'] text-[9px] font-bold uppercase tracking-[0.35em] text-gold-main sm:text-[10px] sm:tracking-[0.4em]">
            THE ORACLE HORIZON DIFFERENCE
          </span>

          <h2 className="mt-4 font-['Cinzel'] text-2xl font-black uppercase leading-tight text-white sm:text-3xl md:text-5xl">
            Why{' '}
            <span className="text-gold-bright">
              Oracle Horizon?
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-['Cormorant_Garamond'] text-base italic leading-relaxed text-white/55 sm:text-lg md:text-xl">
            A space where ancient wisdom meets meaningful learning.
            Discover knowledge, develop your intuition and explore
            your potential with Oracle Horizon.
          </p>

        </motion.div>


        {/* ================================== */}
        {/* WHY ORACLE HORIZON CARDS */}
        {/* ================================== */}

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-7">

          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: item.side === 'left' ? -35 : 35,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                  delay: (index % 2) * 0.1,
                }}
                className="group relative h-full"
              >

                {/* GLASS CARD */}

                <div className="relative flex h-full min-h-[180px] gap-4 overflow-hidden rounded-[22px] border border-white/[0.07] bg-white/[0.025] p-5 shadow-[0_10px_35px_rgba(0,0,0,0.15)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-gold-main/35 hover:bg-white/[0.055] hover:shadow-[0_12px_40px_rgba(212,175,55,0.08)] sm:min-h-[195px] sm:gap-6 sm:rounded-[26px] sm:p-7"
                >

                  {/* BACKGROUND NUMBER */}

                  <div className="pointer-events-none absolute -right-2 -bottom-8 font-['Cinzel'] text-[90px] font-black text-gold-main/[0.025] transition-all duration-500 group-hover:text-gold-main/[0.07] sm:text-[110px]">
                    0{index + 1}
                  </div>


                  {/* ICON CONTAINER */}

                  <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-xl border border-gold-main/20 bg-gold-main/[0.06] text-gold-main shadow-lg transition-all duration-500 group-hover:border-gold-main/50 group-hover:bg-gold-main group-hover:text-black sm:size-16 sm:rounded-2xl">

                    <Icon
                      size={23}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="sm:size-[27px]"
                    />

                  </div>


                  {/* CARD CONTENT */}

                  <div className="relative z-10 flex-1">

                    <span className="mb-2 block font-['Cinzel'] text-[8px] font-bold tracking-[0.16em] text-gold-main/65 sm:text-[9px] sm:tracking-[0.2em]">
                      {item.label}
                    </span>

                    <h3 className="mb-2 font-['Cinzel'] text-sm font-bold leading-snug tracking-wide text-gold-bright transition-colors duration-300 group-hover:text-gold-main sm:text-base md:text-lg">
                      {item.title}
                    </h3>

                    <p className="font-['Manrope'] text-[11px] font-light leading-[1.8] text-white/50 sm:text-xs sm:leading-7 md:text-sm">
                      {item.desc}
                    </p>

                  </div>


                  {/* BOTTOM CARD ACCENT */}

                  <div className="absolute bottom-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold-main/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                </div>

              </motion.div>
            );
          })}

        </div>


        {/* ================================== */}
        {/* PREMIUM JOURNEY CTA */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative mt-14 sm:mt-16 md:mt-20"
        >

          <div className="group relative isolate overflow-hidden rounded-[25px] border border-gold-main/25 bg-[#0d0c09] px-5 py-12 text-center shadow-[0_15px_60px_rgba(0,0,0,0.35)] sm:rounded-[28px] sm:px-12 sm:py-16 md:py-20">


            {/* ================================== */}
            {/* BACKGROUND GOLDEN GLOW */}
            {/* ================================== */}

            <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[350px] -translate-x-1/2 rounded-full bg-gold-main/10 blur-[100px] sm:size-[420px] sm:blur-[110px]" />

            <div className="pointer-events-none absolute -bottom-40 right-0 -z-10 size-72 rounded-full bg-gold-main/[0.07] blur-[100px]" />


            {/* ================================== */}
            {/* DECORATIVE CIRCLES */}
            {/* ================================== */}

            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-main/[0.07] sm:size-[400px]" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[165px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-main/[0.06] sm:size-[300px]" />


            {/* CTA CONTENT */}

            <div className="relative z-10">


              {/* DECORATIVE ICON */}

              <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full border border-gold-main/30 bg-gold-main/[0.07] shadow-[0_0_30px_rgba(212,175,55,0.12)] transition-transform duration-700 group-hover:scale-110 sm:mb-7 sm:size-16">

                <Sparkles
                  size={24}
                  strokeWidth={1.3}
                  className="text-gold-bright sm:size-[27px]"
                />

              </div>


              {/* EYEBROW */}

              <div className="mb-5 flex items-center justify-center gap-3">

                <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-main/70 sm:w-12" />

                <span className="font-['Cinzel'] text-[9px] font-bold uppercase tracking-[0.3em] text-gold-main sm:text-[10px] sm:tracking-[0.4em]">
                  YOUR JOURNEY STARTS HERE
                </span>

                <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-main/70 sm:w-12" />

              </div>


              {/* MAIN HEADING */}

              <h3 className="mx-auto max-w-3xl font-['Cinzel'] text-2xl font-bold leading-[1.4] tracking-wide text-white sm:text-3xl md:text-5xl md:leading-[1.35]">

                Your Journey to

                <span className="mt-1 block text-gold-bright">
                  Knowledge & Discovery
                </span>

                <span className="mt-1 block">
                  Starts Here.
                </span>

              </h3>


              {/* DESCRIPTION */}

              <p className="mx-auto mt-5 max-w-xl font-['Cormorant_Garamond'] text-base leading-relaxed text-white/60 sm:mt-6 sm:text-lg md:text-xl">
                Take the first step towards knowledge, clarity and personal growth.
                Discover a learning experience that inspires you to explore your potential.
              </p>


              {/* EXPLORE COURSES BUTTON */}

              <div className="mt-8 sm:mt-10">

                <a
                  href="https://oracle-horizon-dblzzwomu-siddhartha-khannas-projects.vercel.app/#courses"
                  className="group/button inline-flex items-center justify-center gap-3 rounded-sm bg-gold-main px-7 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.18em] text-black shadow-[0_5px_25px_rgba(212,175,55,0.2)] transition-all duration-500 hover:-translate-y-1 hover:bg-gold-bright hover:shadow-[0_8px_35px_rgba(212,175,55,0.35)] sm:px-10 sm:py-5 sm:text-[11px]"
                >

                  <span>
                    EXPLORE OUR COURSES
                  </span>

                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover/button:translate-x-1.5"
                  />

                </a>

              </div>


              {/* BOTTOM SIGNATURE */}

              <div className="mt-8 flex flex-wrap items-center justify-center gap-2 font-['Cinzel'] text-[8px] font-semibold tracking-[0.18em] text-white/40 sm:gap-4 sm:text-[9px] sm:tracking-[0.25em]">

                <span>DISCOVER</span>

                <span className="text-gold-main">✦</span>

                <span>LEARN</span>

                <span className="text-gold-main">✦</span>

                <span>TRANSFORM</span>

              </div>

            </div>


            {/* BOTTOM GOLD ACCENT */}

            <div className="absolute bottom-0 left-1/2 h-[2px] w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-main/70 to-transparent transition-all duration-700 group-hover:w-2/3" />

          </div>

        </motion.div>

      </div>
    </section>
  );
};
