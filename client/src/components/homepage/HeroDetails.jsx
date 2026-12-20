
import {
  ArrowRight,
  BookOpen,
  Globe,
  GraduationCap,
  Star,
} from 'lucide-react';

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from 'framer-motion';

import { useEffect, useRef } from 'react';

const stats = [
  {
    icon: GraduationCap,
    value: 10000,
    suffix: '+',
    label: 'Students & Alumni',
  },
  {
    icon: Globe,
    value: 50,
    suffix: '+',
    label: 'Countries Reached',
  },
  {
    icon: BookOpen,
    value: 200,
    suffix: '+',
    label: 'Learning Hours',
  },
  {
    icon: Star,
    value: 4.5,
    suffix: '/5',
    label: 'Student Rating',
    decimal: true,
  },
];

function AnimatedNumber({ value, suffix, decimal = false }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);

  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 70,
  });

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    return springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent =
          (decimal
            ? latest.toFixed(1)
            : Math.floor(latest).toLocaleString('en-IN')) + suffix;
      }
    });
  }, [springValue, suffix, decimal]);

  return (
    <span ref={ref}>
      {decimal ? '0.0' : '0'}{suffix}
    </span>
  );
}

export const EnrollmentLinks = () => (
  <div className="relative z-10 mx-auto flex max-w-6xl justify-center px-6 pb-12 text-center md:pb-16">
    <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
      <a
        href="#courses"
        className="group flex items-center justify-center gap-3 rounded-sm bg-gold-main px-8 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.2em] text-black shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all hover:bg-gold-bright hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
      >
        ENROLL NOW
        <ArrowRight
          aria-hidden="true"
          size={14}
          className="transition-transform group-hover:translate-x-1"
        />
      </a>

      <a
        href="#curriculum"
        className="flex items-center justify-center gap-3 rounded-sm border border-gold-main/40 bg-transparent px-8 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.2em] text-gold-main backdrop-blur-md transition-all hover:border-gold-main hover:bg-gold-main/5"
      >
        <BookOpen aria-hidden="true" size={14} />
        VIEW CURRICULUM
      </a>
    </div>
  </div>
);

export const StudentRatings = () => (
  <section
    id="testimonials"
    aria-label="Student ratings"
    className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 pb-16 text-center md:pb-20"
  >
    <div className="glass-study-panel flex flex-col items-center gap-4 rounded-2xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <div
          aria-hidden="true"
          className="flex items-center -space-x-3"
        >
          {[1, 2, 3, 4].map((avatar) => (
            <div
              key={avatar}
              className="size-10 overflow-hidden rounded-full border-2 border-obsidian bg-gold-main/20"
            >
              <img
                src={`https://i.pravatar.cc/150?u=${avatar}`}
                alt=""
                loading="lazy"
                className="size-full object-cover opacity-80 grayscale transition-all hover:grayscale-0"
              />
            </div>
          ))}

          <span className="flex size-10 items-center justify-center rounded-full border-2 border-obsidian bg-gold-main font-['Cinzel'] text-[10px] font-bold text-black">
            10K+
          </span>
        </div>

        <p className="font-['Cormorant_Garamond'] text-sm text-white/70 italic md:text-base">
          Join <span className="font-bold text-gold-main">10,000+</span> seekers worldwide
        </p>
      </div>

      <div className="flex items-center gap-2">
        <div aria-hidden="true" className="flex gap-1">
          {[1, 2, 3, 4, 5].map((rating) => (
            <Star
              key={rating}
              size={14}
              className={
                rating <= 4
                  ? 'fill-current text-gold-main'
                  : 'text-gold-main/30'
              }
            />
          ))}
        </div>

        <span className="text-xs font-bold tracking-widest text-gold-main/80">
          4.5/5 STUDENT RATING
        </span>
      </div>
    </div>
  </section>
);

export const CourseStats = () => {
  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Academy global impact"
      className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-4 text-center md:pt-16 md:pb-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-8"
      >
        <p className="mb-3 font-['Cinzel'] text-[10px] font-bold tracking-[0.4em] text-gold-main">
          THE ORACLE HORIZON LEGACY
        </p>

        <h2 className="font-['Cinzel'] text-2xl font-bold tracking-wide text-white md:text-4xl">
          Our Global <span className="text-gold-bright">Impact</span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-['Cormorant_Garamond'] text-base text-white/50 md:text-lg">
          Empowering seekers with ancient wisdom, knowledge and transformative learning.
        </p>
      </motion.div>

      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {stats.map(({ icon: Icon, value, suffix, label, decimal }, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 35 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            className="glass-study-panel group relative flex flex-col items-center overflow-hidden rounded-2xl border border-gold-main/10 p-5 transition-all duration-500 hover:-translate-y-2 hover:border-gold-main/50 hover:shadow-[0_10px_40px_rgba(212,175,55,0.08)] sm:p-8"
          >
            <Icon
              aria-hidden="true"
              size={25}
              className="mb-5 text-gold-main/60 transition-all duration-500 group-hover:scale-125 group-hover:text-gold-bright"
            />

            <dd className="mb-2 font-['Cinzel'] text-2xl font-bold text-gold-bright md:text-4xl">
              <AnimatedNumber
                value={value}
                suffix={suffix}
                decimal={decimal}
              />
            </dd>

            <dt className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 transition-colors group-hover:text-gold-main/80 sm:text-[10px]">
              {label}
            </dt>

            <div className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-gold-main transition-all duration-500 group-hover:w-2/3" />
          </motion.div>
        ))}
      </dl>
    </section>
  );
};
