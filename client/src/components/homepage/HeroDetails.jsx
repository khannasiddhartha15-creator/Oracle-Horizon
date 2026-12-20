
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  Star,
} from 'lucide-react';

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

import {
  useEffect,
  useRef,
  useState,
} from 'react';


// ==========================================
// GLOBAL IMPACT STATISTICS
// ==========================================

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


// ==========================================
// ANIMATED NUMBER COMPONENT
// ==========================================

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


// ==========================================
// ENROLLMENT LINKS
// ==========================================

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


// ==========================================
// STUDENT TESTIMONIAL DATA
// 10 ILLUSTRATIVE REVIEW DRAFTS
// ==========================================

const testimonials = [
  {
    quote:
      'Bhawna Ma’am explains Tarot in such a simple and beautiful way. Even as a beginner, I could understand the cards and their meanings. The practical examples made learning so much easier!',
    name: 'Tarot Course Learner',
    course: 'Tarot Reading',
    initials: 'TL',
  },
  {
    quote:
      'I always had an interest in Vastu but never knew where to start. The concepts were explained step by step, with examples that I could relate to my own home. A truly enriching experience!',
    name: 'Vastu Course Learner',
    course: 'Vastu Shastra',
    initials: 'VL',
  },
  {
    quote:
      'The best part is the way everything is explained with patience. It is not just about learning something new, but also understanding yourself better. Thank you, Bhawna Ma’am!',
    name: 'Academy Learner',
    course: 'Spiritual Learning',
    initials: 'AL',
  },
  {
    quote:
      'I loved how the sessions connected traditional knowledge with practical understanding. The guidance was helpful, and I feel much more confident exploring my interest in Tarot.',
    name: 'Tarot Course Learner',
    course: 'Tarot & Intuition',
    initials: 'TC',
  },
  {
    quote:
      'A very thoughtfully designed learning experience. The explanations are clear, the topics are interesting, and you feel encouraged to keep learning at your own pace.',
    name: 'Academy Learner',
    course: 'Online Learning',
    initials: 'OL',
  },
  {
    quote:
      'Oracle Horizon has helped me look at spiritual learning from a fresh perspective. The combination of knowledge, guidance and practical application makes the experience special.',
    name: 'Academy Learner',
    course: 'Spiritual Sciences',
    initials: 'AS',
  },
  {
    quote:
      'I was always curious about Astrology but found it difficult to understand. The way the concepts are broken down makes the subject much more approachable and interesting.',
    name: 'Astrology Learner',
    course: 'Astrology',
    initials: 'AL',
  },
  {
    quote:
      'Learning about crystals and their traditional uses has been fascinating. I particularly appreciate the simple explanations and the structured approach to every topic.',
    name: 'Crystal Healing Learner',
    course: 'Crystal Healing',
    initials: 'CH',
  },
  {
    quote:
      'The learning environment feels welcoming and encouraging. You can explore your interests, ask questions and gradually build confidence. Really appreciate the guidance!',
    name: 'Academy Learner',
    course: 'Personal Growth',
    initials: 'AG',
  },
  {
    quote:
      'A lovely experience for anyone interested in understanding ancient wisdom. The sessions make complex ideas easier to follow and inspire you to continue learning.',
    name: 'Academy Learner',
    course: 'Ancient Wisdom & Learning',
    initials: 'AW',
  },
];


// ==========================================
// SCROLLABLE AND AUTO-PLAY TESTIMONIALS
// ==========================================

export const StudentRatings = () => {
  const trackRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  // Scroll by one card
  const scrollTestimonials = (direction) => {
    const track = trackRef.current;

    if (!track) return;

    const firstCard = track.querySelector(
      '[data-testimonial-card]'
    );

    if (!firstCard) return;

    const styles = window.getComputedStyle(track);

    const gap =
      parseFloat(styles.columnGap || styles.gap || '0') || 0;

    const step =
      firstCard.getBoundingClientRect().width + gap;

    track.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };


  // Automatic carousel movement
  useEffect(() => {
    const track = trackRef.current;

    if (!track || isPaused || shouldReduceMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      const firstCard = track.querySelector(
        '[data-testimonial-card]'
      );

      if (!firstCard) return;

      const styles = window.getComputedStyle(track);

      const gap =
        parseFloat(styles.columnGap || styles.gap || '0') || 0;

      const step =
        firstCard.getBoundingClientRect().width + gap;

      const maxScroll =
        track.scrollWidth - track.clientWidth;

      if (maxScroll <= 5) return;

      // Reach the end, then restart from the beginning.
      if (track.scrollLeft >= maxScroll - 5) {
        track.scrollTo({
          left: 0,
          behavior: 'smooth',
        });
      } else if (track.scrollLeft + step >= maxScroll) {
        track.scrollTo({
          left: maxScroll,
          behavior: 'smooth',
        });
      } else {
        track.scrollBy({
          left: step,
          behavior: 'smooth',
        });
      }
    }, 3800);

    return () => {
      window.clearInterval(interval);
    };
  }, [isPaused, shouldReduceMotion]);


  return (
    <section
      id="testimonials"
      aria-label="Student testimonials"
      className="relative mx-auto max-w-7xl overflow-hidden px-5 py-14 sm:px-6 sm:py-20"
    >

      {/* BACKGROUND AMBIENT GLOW */}

      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-main/[0.05] blur-[120px]" />


      {/* SECTION HEADER */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-10 text-center"
      >

        <p className="mb-3 font-['Cinzel'] text-[10px] font-bold tracking-[0.35em] text-gold-main">
          THE ORACLE HORIZON COMMUNITY
        </p>

        <h2 className="font-['Cinzel'] text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
          Join{' '}
          <span className="text-gold-bright">
            10,000+
          </span>{' '}
          seekers

          <span className="mt-2 block text-gold-bright">
            worldwide
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-['Cormorant_Garamond'] text-base italic text-white/55 sm:text-lg">
          Every learning journey has a story. Explore the experiences
          of our growing learning community.
        </p>


        {/* RATING */}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={15}
                className={
                  star <= 4
                    ? 'fill-current text-gold-main'
                    : 'text-gold-main/40'
                }
              />
            ))}
          </div>

          <span className="text-[10px] font-bold tracking-[0.2em] text-gold-main/80">
            4.5/5 STUDENT RATING
          </span>

        </div>

      </motion.div>


      {/* CAROUSEL HEADER AND NAVIGATION */}

      <div className="mb-5 flex items-center justify-between">

        <div>
          <p className="font-['Cinzel'] text-[9px] font-bold tracking-[0.2em] text-white/50">
            STUDENT EXPERIENCES
          </p>

          <p className="mt-1 text-[10px] text-white/30">
            Real learning journeys matter.
          </p>
        </div>

        <div className="flex gap-2">

          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => scrollTestimonials(-1)}
            className="flex size-10 items-center justify-center rounded-full border border-gold-main/30 bg-white/[0.03] text-gold-main transition-all duration-300 hover:border-gold-main hover:bg-gold-main hover:text-black"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => scrollTestimonials(1)}
            className="flex size-10 items-center justify-center rounded-full border border-gold-main/30 bg-white/[0.03] text-gold-main transition-all duration-300 hover:border-gold-main hover:bg-gold-main hover:text-black"
          >
            <ChevronRight size={19} />
          </button>

        </div>
      </div>


      {/* TESTIMONIAL TRACK */}

      <div
        ref={trackRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setIsPaused(false);
          }
        }}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 py-4 pb-6 [&::-webkit-scrollbar]:hidden"
        style={{
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >

        {testimonials.map((item, index) => (
          <motion.article
            key={index}
            data-testimonial-card
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    borderColor: [
                      'rgba(212,175,55,0.16)',
                      'rgba(212,175,55,0.58)',
                      'rgba(212,175,55,0.20)',
                      'rgba(212,175,55,0.16)',
                    ],
                    boxShadow: [
                      '0 0 6px rgba(212,175,55,0.04)',
                      '0 0 18px rgba(212,175,55,0.17)',
                      '0 0 10px rgba(212,175,55,0.07)',
                      '0 0 6px rgba(212,175,55,0.04)',
                    ],
                  }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    opacity: {
                      duration: 0.6,
                      delay: (index % 3) * 0.08,
                    },
                    y: {
                      duration: 0.6,
                    },
                    borderColor: {
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: (index % 5) * 0.35,
                    },
                    boxShadow: {
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: (index % 5) * 0.35,
                    },
                  }
            }
            className="group relative flex min-h-[300px] w-[88%] min-w-[280px] max-w-[390px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[24px] border bg-gradient-to-br from-[#19150d] via-[#100f0b] to-[#090909] p-6 transition-colors duration-500 sm:w-[60%] sm:p-7 lg:w-[calc(33.333%-14px)]"
          >

            {/* INNER AMBIENT GLOW */}

            <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-gold-main/10 opacity-30 blur-[60px] transition-opacity duration-700 group-hover:opacity-80" />


            {/* LARGE DECORATIVE QUOTE */}

            <div className="pointer-events-none absolute right-5 top-1 font-serif text-[110px] leading-none text-gold-main/[0.07]">
              “
            </div>


            {/* TOP BADGES */}

            <div className="relative z-10 flex items-center justify-between gap-3">

              <div className="inline-flex items-center gap-2 rounded-full border border-gold-main/20 bg-gold-main/[0.06] px-3 py-1.5">
                <span className="size-1.5 rounded-full bg-gold-main shadow-[0_0_8px_rgba(212,175,55,0.8)]" />

                <span className="font-['Cinzel'] text-[9px] font-bold tracking-[0.14em] text-gold-main">
                  STUDENT STORY
                </span>
              </div>

              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={12}
                    className="fill-current text-gold-main"
                  />
                ))}
              </div>

            </div>


            {/* REVIEW CONTENT */}

            <div className="relative z-10 my-7">

              <div className="mb-3 h-px w-10 bg-gradient-to-r from-gold-main/70 to-transparent" />

              <p className="font-['Cormorant_Garamond'] text-lg leading-relaxed text-white/80 italic sm:text-xl">
                “{item.quote}”
              </p>

            </div>


            {/* STUDENT PROFILE */}

            <div className="relative z-10 mt-auto flex items-center gap-3 border-t border-gold-main/15 pt-5">

              <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold-main/40 bg-gradient-to-br from-gold-main/20 to-transparent shadow-[0_0_18px_rgba(212,175,55,0.10)]">

                <span className="font-['Cinzel'] text-xs font-bold tracking-wide text-gold-bright">
                  {item.initials}
                </span>

              </div>

              <div className="min-w-0 flex-1">

                <p className="truncate font-['Cinzel'] text-[11px] font-bold tracking-wide text-gold-bright">
                  {item.name}
                </p>

                <p className="mt-1 text-[10px] tracking-wide text-white/40">
                  {item.course}
                </p>

              </div>

              <GraduationCap
                size={20}
                className="shrink-0 text-gold-main/50 transition-colors duration-300 group-hover:text-gold-main"
              />

            </div>


            {/* BOTTOM GLOW LINE */}

            <div className="absolute bottom-0 left-1/2 h-[2px] w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-main to-transparent opacity-50 transition-all duration-700 group-hover:w-2/3 group-hover:opacity-100" />

          </motion.article>
        ))}

      </div>


      {/* CAROUSEL FOOTER */}

      <div className="mt-3 flex items-center justify-center gap-2">

        <span className="size-1.5 animate-pulse rounded-full bg-gold-main" />

        <p className="font-['Cinzel'] text-[9px] tracking-[0.2em] text-white/35">
          {isPaused
            ? 'TESTIMONIAL AUTOPLAY PAUSED'
            : 'SWIPE OR USE THE ARROWS TO EXPLORE'}
        </p>

      </div>

    </section>
  );
};


// ==========================================
// COURSE STATS / GLOBAL IMPACT
// ==========================================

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

      {/* SECTION HEADER */}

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
          Our Global{' '}
          <span className="text-gold-bright">
            Impact
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-['Cormorant_Garamond'] text-base text-white/50 md:text-lg">
          Empowering seekers with ancient wisdom, knowledge and transformative learning.
        </p>

      </motion.div>


      {/* STAT CARDS */}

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
