
import React from 'react';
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

export const Curriculum = () => {
  return (
    <section
      id="curriculum"
      className="relative overflow-hidden px-6 pt-10 pb-20 md:pt-14 md:pb-24"
    >
      {/* Section Divider */}
      <div className="mx-auto mb-16 h-px max-w-4xl bg-gradient-to-r from-transparent via-gold-main/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <span className="font-['Cinzel'] text-[10px] font-bold uppercase tracking-[0.4em] text-gold-main">
            THE ORACLE HORIZON DIFFERENCE
          </span>

          <h2 className="mt-4 mb-6 font-['Cinzel'] text-3xl font-black uppercase text-white shimmer-gold md:text-5xl">
            Why <span className="text-gold-bright">Oracle Horizon?</span>
          </h2>

          <p className="mx-auto max-w-2xl font-['Cormorant_Garamond'] text-lg italic leading-relaxed text-white/50 md:text-xl">
            A space where ancient wisdom meets meaningful learning.
            Discover knowledge, develop your intuition and explore
            your potential with Oracle Horizon.
          </p>
        </motion.div>

        {/* WHY ORACLE HORIZON CARDS */}
        <div className="grid gap-6 md:grid-cols-2 md:gap-x-10 md:gap-y-8">
          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: item.side === 'left' ? -50 : 50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  margin: '-50px',
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                  delay: (index % 2) * 0.12,
                }}
                className="group relative h-full"
              >
                {/* GLASS CARD */}
                <div className="relative flex h-full gap-5 overflow-hidden rounded-[28px] border border-white/5 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-gold-main/30 hover:bg-white/[0.07] hover:shadow-[0_0_30px_rgba(212,175,55,0.10)] sm:gap-6 sm:p-8">

                  {/* BACKGROUND DECORATION */}
                  <div className="pointer-events-none absolute -right-5 -bottom-8 font-['Cinzel'] text-[100px] font-black text-gold-main opacity-[0.025] transition-opacity duration-500 group-hover:opacity-[0.07]">
                    0{index + 1}
                  </div>

                  {/* ICON */}
                  <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl border border-gold-main/20 bg-gold-main/5 text-gold-main shadow-lg transition-all duration-500 group-hover:bg-gold-main group-hover:text-black sm:size-16">
                    <Icon size={26} strokeWidth={1.5} />
                  </div>

                  {/* CONTENT */}
                  <div className="relative z-10 flex-1">

                    <span className="mb-3 block font-['Cinzel'] text-[9px] font-bold tracking-[0.2em] text-gold-main/60">
                      {item.label}
                    </span>

                    <h3 className="mb-3 font-['Cinzel'] text-base font-bold leading-snug tracking-wide text-gold-bright transition-colors duration-300 group-hover:text-gold-main sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="font-['Manrope'] text-xs font-light leading-7 text-white/45 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* GOLD ACCENT */}
                <div className="absolute bottom-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold-main/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 text-center"
        >
          <div className="glass-study-panel rounded-3xl border border-gold-main/10 px-6 py-9 sm:px-10">
            <p className="mb-3 font-['Cinzel'] text-[10px] font-bold uppercase tracking-[0.3em] text-gold-main">
              YOUR JOURNEY STARTS HERE
            </p>

            <h3 className="mb-4 font-['Cinzel'] text-xl font-bold text-white md:text-2xl">
              Ready to Explore Your Potential?
            </h3>

            <p className="mx-auto mb-7 max-w-xl font-['Cormorant_Garamond'] text-base italic text-white/50 md:text-lg">
              Take the first step towards knowledge, clarity and personal growth with Oracle Horizon.
            </p>

            <a
              href="#courses"
              className="group inline-flex items-center justify-center gap-3 rounded-sm bg-gold-main px-8 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.2em] text-black transition-all duration-300 hover:bg-gold-bright hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
            >
              EXPLORE OUR COURSES
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
