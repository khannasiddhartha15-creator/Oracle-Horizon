
import { useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Check,
  Compass,
  Crown,
  Gem,
  Layers,
  Lock,
  Orbit,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { courseCategories } from './courseData';

const CONTACT_EMAIL = 'Oraclehorizon12@gmail.com';

const CONTACT_URL = 'https://oraclehorizon.graphy.com/contactus';

const categoryIcons = {
  tarot: Layers,
  vastu: Compass,
  astrology: Orbit,
  'crystal-healing': Gem,
};

const availableCourses = courseCategories.filter(
  (course) => !course.comingSoon
);

const upcomingCourses = courseCategories.filter(
  (course) => course.comingSoon
);

const languages = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
];

const panelVariants = {
  initial: {
    opacity: 0,
    y: 22,
    filter: 'blur(5px)',
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -14,
    filter: 'blur(4px)',
    transition: {
      duration: 0.22,
      ease: 'easeInOut',
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.10,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const PlanCard = ({ course, plan, language }) => {
  const content = plan[language] ?? plan.en;

  const isTarot = course.id === 'tarot';
  const isPremium = plan.name === 'Premium' || isTarot;

  const Icon = isPremium ? Crown : Sparkles;

  const saving = plan.price ? plan.oldPrice - plan.price : 0;

  return (
    <div
      className={`relative rounded-[30px] transition-all duration-500 motion-safe:hover:-translate-y-1.5 ${
        isPremium
          ? 'bg-linear-to-b from-gold-bright/80 via-gold-main/45 to-gold-main/10 p-px shadow-[0_0_70px_-20px_rgba(212,175,55,0.55)]'
          : 'bg-linear-to-b from-gold-main/30 to-gold-main/5 p-px hover:shadow-[0_0_50px_-25px_rgba(212,175,55,0.4)]'
      }`}
    >
      {isPremium && (
        <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-linear-to-r from-gold-bright to-gold-main px-5 py-1.5 font-['Cinzel'] text-[10px] font-black tracking-[0.25em] whitespace-nowrap text-black uppercase shadow-lg">
          {isTarot ? 'Premium' : 'Recommended'}
        </span>
      )}

      <article className="group flex h-full flex-col rounded-[29px] bg-[#120a19]/95 p-5 backdrop-blur-xl sm:p-7">

        {plan.thumbnail && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-gold-main/20">
            <img
              src={plan.thumbnail}
              alt=""
              loading="lazy"
              className="aspect-video w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </div>
        )}

        <div
          className={`flex items-center gap-3 ${
            isTarot ? 'justify-center text-center' : ''
          }`}
        >
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-xl border ${
              isPremium
                ? 'border-gold-main/60 bg-gold-main/20 text-gold-bright'
                : 'border-gold-main/25 bg-gold-main/10 text-gold-main'
            }`}
          >
            <Icon aria-hidden="true" size={19} />
          </span>

          <h3
            lang={language}
            className="font-['Cinzel'] text-2xl font-bold text-gold-bright sm:text-3xl"
          >
            {content.title ?? plan.name}
          </h3>
        </div>

        <p
          lang={language}
          className={`mt-3 text-sm leading-relaxed text-white/65 ${
            isTarot ? 'text-center' : ''
          }`}
        >
          {content.description}
        </p>

        {!isTarot && (
          <div className="my-6 rounded-2xl border border-gold-main/15 bg-black/25 px-5 py-4">
            {plan.price ? (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-['Cinzel'] text-4xl font-black text-white">
                  ${plan.price}
                </span>

                <s className="text-base text-white/40">
                  ${plan.oldPrice}
                </s>

                <span className="ml-auto rounded-full border border-gold-main/30 bg-gold-main/10 px-3 py-1 text-[10px] font-bold tracking-wider text-gold-bright uppercase">
                  {plan.discount}
                </span>

                {saving > 0 && (
                  <p className="basis-full text-xs text-gold-bright/70">
                    You save ${saving}
                  </p>
                )}
              </div>
            ) : (
              <span className="text-sm text-gold-bright/80">
                Pricing to be announced
              </span>
            )}
          </div>
        )}

        <ul
          lang={language}
          className={`grow space-y-3 text-sm text-white/80 ${
            isTarot ? 'text-center' : ''
          }`}
        >
          {(content.features ?? []).map((feature, index) => {
            const isInherited = isPremium && index === 0;

            return (
              <li
                key={feature}
                className={`flex items-start gap-3 ${
                  isTarot ? 'justify-center' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-gold-main/40 bg-gold-main/10"
                >
                  <Check size={12} className="text-gold-main" />
                </span>

                <span
                  className={
                    isInherited
                      ? 'font-semibold text-gold-bright'
                      : ''
                  }
                >
                  {feature}
                </span>
              </li>
            );
          })}
        </ul>

        <a
          href={CONTACT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about ${course.name} ${plan.name}`}
          className={`mt-7 flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-xs font-black tracking-[0.2em] uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-main ${
            isPremium
              ? 'bg-linear-to-r from-gold-bright via-gold-main to-gold-bright text-black shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_35px_rgba(212,175,55,0.55)]'
              : 'border border-gold-main/45 text-gold-bright hover:bg-gold-main/10'
          }`}
        >
          Ask About This Plan
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </article>
    </div>
  );
};

export const Courses = () => {
  const [activeCourseId, setActiveCourseId] = useState('tarot');
  const [tarotLanguage, setTarotLanguage] = useState('en');

  const activeCourse = availableCourses.find(
    (course) => course.id === activeCourseId
  );

  const language =
    activeCourse?.id === 'tarot' ? tarotLanguage : 'en';

  const handleTabKey = (event, courseId) => {
    const index = availableCourses.findIndex(
      (course) => course.id === courseId
    );

    const lastIndex = availableCourses.length - 1;

    const nextIndex = {
      ArrowLeft: index === 0 ? lastIndex : index - 1,
      ArrowRight: index === lastIndex ? 0 : index + 1,
      Home: 0,
      End: lastIndex,
    }[event.key];

    if (!Number.isInteger(nextIndex)) return;

    event.preventDefault();

    const nextCourse = availableCourses[nextIndex];

    setActiveCourseId(nextCourse.id);

    document
      .getElementById(`course-tab-${nextCourse.id}`)
      ?.focus();
  };

  const upcomingNames = upcomingCourses
    .map((course) => course.name)
    .join(' and ');

  const notifySubject = encodeURIComponent(
    'Notify me about new courses'
  );

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 pb-8 text-[#f0e8d0] sm:px-6"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -z-10 size-125 -translate-x-1/2 rounded-full bg-gold-main/5 blur-[140px]" />

      {/* SECTION HEADING */}
      <div className="mb-10 text-center sm:mb-12">
        <p className="font-['Cinzel'] text-[11px] font-bold tracking-[0.4em] text-gold-main/80 uppercase">
          Begin Your Journey
        </p>

        <h2
          id="courses-heading"
          className="shimmer-gold mt-3 font-['Cinzel'] text-3xl font-black tracking-tighter uppercase md:text-5xl"
        >
          Our Courses
        </h2>

        <div
          aria-hidden="true"
          className="mx-auto mt-5 flex max-w-xs items-center gap-3 text-gold-main before:h-px before:flex-1 before:bg-gold-main/50 after:h-px after:flex-1 after:bg-gold-main/50"
        >
          ✦
        </div>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
          Choose an available course to explore its Basic and Premium plans.
        </p>
      </div>

      {/* COURSE CATEGORY TABS */}
      <div
        role="tablist"
        aria-label="Course categories"
        className="mx-auto grid max-w-3xl grid-cols-2 gap-1.5 rounded-3xl border border-gold-main/20 bg-black/40 p-1.5 backdrop-blur-xl sm:grid-cols-4 sm:rounded-full"
      >
        {courseCategories.map((course) => {
          const isSelected = course.id === activeCourseId;
          const Icon = categoryIcons[course.id];

          const tabStyle = course.comingSoon
            ? 'cursor-not-allowed border-transparent text-white/45'
            : isSelected
              ? 'border-transparent text-gold-bright'
              : 'cursor-pointer border-transparent text-white/70 hover:text-gold-bright';

          return (
            <button
              key={course.id}
              type="button"
              id={`course-tab-${course.id}`}
              role="tab"
              disabled={course.comingSoon}
              aria-selected={isSelected}
              aria-controls={
                course.comingSoon
                  ? undefined
                  : `course-panel-${course.id}`
              }
              tabIndex={isSelected ? 0 : -1}
              onClick={
                course.comingSoon
                  ? undefined
                  : () => setActiveCourseId(course.id)
              }
              onKeyDown={
                course.comingSoon
                  ? undefined
                  : (event) => handleTabKey(event, course.id)
              }
              className={`relative isolate flex min-h-14 flex-col items-center justify-center gap-0.5 overflow-hidden rounded-2xl border px-2 py-2 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-main sm:rounded-full ${tabStyle}`}
            >
              {isSelected && (
                <motion.span
                  layoutId="active-course-highlight"
                  className="absolute inset-0 -z-10 rounded-2xl border border-gold-main/60 bg-gradient-to-b from-gold-main/30 to-gold-main/10 shadow-[0_0_25px_rgba(212,175,55,0.2)] sm:rounded-full"
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}

              <span className="relative z-10 flex flex-wrap items-center justify-center gap-x-2 font-['Cinzel'] text-xs font-bold sm:text-sm">
                <Icon
                  aria-hidden="true"
                  size={15}
                  className="shrink-0 text-gold-main"
                />
                {course.name}
              </span>

              {course.comingSoon && (
                <span className="relative z-10 flex items-center gap-1 text-[9px] font-bold tracking-wider text-gold-bright/70 uppercase">
                  <Lock aria-hidden="true" size={9} />
                  Coming Soon
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ANIMATED COURSE CONTENT */}
      <AnimatePresence mode="wait" initial={false}>
        {activeCourse && (
          <motion.div
            key={activeCourse.id}
            id={`course-panel-${activeCourse.id}`}
            role="tabpanel"
            aria-labelledby={`course-tab-${activeCourse.id}`}
            tabIndex={0}
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="mt-12 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-main"
          >
            {/* COURSE HEADING AND LANGUAGE */}
            <div
              className={`mb-9 flex flex-col items-center gap-5 ${
                activeCourse.id === 'tarot'
                  ? 'text-center'
                  : 'sm:flex-row sm:justify-between'
              }`}
            >
              <div
                className={
                  activeCourse.id === 'tarot'
                    ? 'w-full text-center'
                    : 'border-l-2 border-gold-main/60 pl-4'
                }
              >
                <p className="font-['Cinzel'] text-xl font-bold text-gold-bright sm:text-2xl">
                  {activeCourse.name} Plans
                </p>

                <p className="mt-1 text-sm text-white/65">
                  {activeCourse.summary}
                </p>
              </div>

              {activeCourse.id === 'tarot' && (
                <div
                  role="group"
                  aria-label="Plan language"
                  className="mx-auto flex gap-1 rounded-full border border-gold-main/25 bg-black/30 p-1"
                >
                  {languages.map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      lang={id}
                      aria-pressed={tarotLanguage === id}
                      onClick={() => setTarotLanguage(id)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-gold-main ${
                        tarotLanguage === id
                          ? 'bg-gold-main/20 text-gold-bright'
                          : 'text-white/65 hover:text-gold-bright'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* PLAN CARDS */}
            <div
              className={`grid gap-8 sm:gap-7 ${
                activeCourse.id === 'tarot'
                  ? 'grid-cols-1 justify-items-center'
                  : 'sm:grid-cols-2'
              }`}
            >
              {activeCourse.plans.map((plan, index) => (
                <motion.div
                  key={`${activeCourse.id}-${plan.name}`}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  className={
                    activeCourse.id === 'tarot'
                      ? 'w-full max-w-xl'
                      : 'w-full'
                  }
                >
                  <PlanCard
                    course={activeCourse}
                    plan={plan}
                    language={language}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* UPCOMING COURSES */}
      {upcomingCourses.length > 0 && (
        <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-gold-main/20 bg-gold-main/[0.03] px-6 py-6 text-center sm:flex-row sm:text-left">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-main/30 bg-gold-main/10 text-gold-main"
          >
            <Bell size={18} />
          </span>

          <p className="grow text-sm leading-relaxed text-white/70">
            <span className="font-['Cinzel'] font-bold text-gold-bright">
              {upcomingNames}
            </span>{' '}
            are coming soon. Be the first to know when they open.
          </p>

          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${notifySubject}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold-main/45 px-5 py-2.5 text-xs font-bold tracking-widest text-gold-bright uppercase transition-colors hover:bg-gold-main/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-main"
          >
            Notify Me
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      )}
    </section>
  );
};

export default Courses;
