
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
} from 'framer-motion';

import { useEffect, useRef } from 'react';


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
// STUDENT TESTIMONIALS
// 10 SAMPLE TESTIMONIAL DRAFTS
// ==========================================

const testimonials = [
  {
    quote:
      'Bhawna Ma’am explains Tarot in such a simple and beautiful way. Even as a beginner, I could understand the cards and their meanings. The practical examples made learning so much easier!',
    name: 'Tarot Course Learner',
    course: 'Tarot Reading',
  },
  {
    quote:
      'I always had an interest in Vastu but never knew where to start. The concepts were explained step by step, with examples that I could relate to my own home. A truly enriching experience!',
    name: 'Vastu Course Learner',
    course: 'Vastu Shastra',
  },
  {
    quote:
      'The best part is the way everything is explained with patience. It is not just about learning something new, but also understanding yourself better. Thank you, Bhawna Ma’am!',
    name: 'Academy Learner',
    course: 'Spiritual Learning',
  },
  {
    quote:
      'I loved how the sessions connected traditional knowledge with practical understanding. The guidance was helpful, and I feel much more confident exploring my interest in Tarot.',
    name: 'Tarot Course Learner',
    course: 'Tarot & Intuition',
  },
  {
    quote:
      'A very thoughtfully designed learning experience. The explanations are clear, the topics are interesting, and you feel encouraged to keep learning at your own pace.',
    name: 'Academy Learner',
    course: 'Online Learning',
  },
  {
    quote:
      'Oracle Horizon has helped me look at spiritual learning from a fresh perspective. The combination of knowledge, guidance and practical application makes the experience special.',
    name: 'Academy Learner',
    course: 'Spiritual Sciences',
  },
  {
    quote:
      'I was always curious about Astrology but found it difficult to understand. The way the concepts are broken down makes the subject much more approachable and interesting.',
    name: 'Astrology Learner',
    course: 'Astrology',
  },
  {
    quote:
      'Learning about crystals and their traditional uses has been fascinating. I particularly appreciate the simple explanations and the structured approach to every topic.',
    name: 'Crystal Healing Learner',
    course: 'Crystal Healing',
  },
  {
    quote:
      'The learning environment feels welcoming and encouraging. You can explore your interests, ask questions and gradually build confidence. Really appreciate the guidance!',
    name: 'Academy Learner',
    course: 'Personal Growth',
  },
  {
    quote:
      'A lovely experience for anyone interested in understanding ancient wisdom. The sessions make complex ideas easier to follow and inspire you to continue learning.',
    name: 'Academy Learner',
    course: 'Ancient Wisdom & Learning',
  },
];


// ==========================================
// SCROLLABLE STUDENT TESTIMONIAL CAROUSEL
// ==========================================

export const StudentRatings = () => {
  const trackRef = useRef(null);

  const scrollTestimonials = (direction) => {
    if (!trackRef.current) return;

    trackRef.current.scrollBy({
      left: direction * trackRef.current.clientWidth * 0.8,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="testimonials"
      aria-label="Student testimonials"
      className="relative mx-auto max-w-7xl overflow-hidden px-5 py-12 sm:px-6 sm:py-16"
    >

      {/* SECTION HEADER */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-9 text-center"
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

        {/* STUDENT RATING */}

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


      {/* CAROUSEL NAVIGATION */}

      <div className="mb-5 flex items-center justify-between">

        <p className="font-['Cinzel'] text-[9px] font-bold tracking-[0.2em] text-white/40">
          STUDENT EXPERIENCES
        </p>

        <div className="flex gap-2">

          <button
            type="button"
            aria-label="Previous testimonials"
            onClick={() => scrollTestimonials(-1)}
            className="flex size-10 items-center justify-center rounded-full border border-gold-main/25 text-gold-main transition-all hover:bg-gold-main hover:text-black"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            aria-label="Next testimonials"
            onClick={() => scrollTestimonials(1)}
            className="flex size-10 items-center justify-center rounded-full border border-gold-main/25 text-gold-main transition-all hover:bg-gold-main hover:text-black"
          >
            <ChevronRight size={19} />
          </button>

        </div>
      </div>


      {/* TESTIMONIAL CARDS */}

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [&::-webkit-scrollbar]:hidden"
        style={{
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >

        {testimonials.map((item, index) => (
          <motion.article
            key={index}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: (index % 3) * 0.1,
            }}
            className="glass-study-panel group relative flex min-h-[245px] w-[88%] min-w-[280px] max-w-[410px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-gold-main/10 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold-main/40 hover:shadow-[0_10px_35px_rgba(212,175,55,0.08)] sm:w-[65%] sm:p-7 lg:w-[calc(33.333%-11px)]"
          >

            {/* DECORATIVE QUOTE */}

            <div className="pointer-events-none absolute right-5 top-2 font-serif text-7xl leading-none text-gold-main/10">
              “
            </div>


            {/* REVIEW CONTENT */}

            <div className="relative z-10">

              <div className="mb-5 flex items-center gap-1">
                <Star
                  size={15}
                  className="fill-current text-gold-main"
                />

                <span className="text-[10px] font-bold tracking-widest text-gold-main/80">
                  STUDENT EXPERIENCE
                </span>
              </div>

              <p className="font-['Cormorant_Garamond'] text-lg leading-relaxed text-white/75 italic">
                “{item.quote}”
              </p>

            </div>


            {/* STUDENT DETAILS */}

            <div className="relative z-10 mt-7 flex items-center gap-3 border-t border-white/10 pt-4">

              <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold-main/30 bg-gold-main/10">
                <GraduationCap
                  size={18}
                  className="text-gold-main"
                />
              </div>

              <div className="min-w-0">

                <p className="truncate font-['Cinzel'] text-xs font-bold text-gold-bright">
                  {item.name}
                </p>

                <p className="mt-1 text-[10px] tracking-wide text-white/40">
                  {item.course}
                </p>

              </div>
            </div>


            {/* BOTTOM GOLD ACCENT */}

            <div className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-gold-main transition-all duration-500 group-hover:w-2/3" />

          </motion.article>
        ))}

      </div>


      {/* SWIPE INSTRUCTION */}

      <p className="mt-2 text-center font-['Cinzel'] text-[9px] tracking-[0.2em] text-white/30">
        SWIPE OR USE THE ARROWS TO EXPLORE
      </p>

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
