import { useState } from 'react';
import { ArrowUpRight, Check, Compass, Crown, Gem, Layers, Lock, Orbit, Sparkles } from 'lucide-react';
import { courseCategories } from './courseData';

const categoryIcons = { tarot: Layers, vastu: Compass, astrology: Orbit, 'crystal-healing': Gem };
const availableCourses = courseCategories.filter((course) => !course.comingSoon);
const languages = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
];

const PlanCard = ({ course, plan, language }) => {
  const content = plan[language] ?? plan.en;
  const isPremium = plan.name === 'Premium';
  const Icon = isPremium ? Crown : Sparkles;
  const subject = encodeURIComponent(`${course.name} — ${plan.name} plan inquiry`);

  return (
    <article className={`glass-study-panel flex flex-col rounded-[28px] p-5 sm:p-7 ${isPremium ? 'border-gold-main/50!' : ''}`}>
      {plan.thumbnail && (
        <img src={plan.thumbnail} alt="" loading="lazy" className="mb-6 aspect-video w-full rounded-2xl border border-white/10 object-cover" />
      )}
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-gold-main/25 bg-gold-main/10 text-gold-main">
          <Icon aria-hidden="true" size={18} />
        </span>
        <h3 lang={language} className="font-['Cinzel'] text-2xl font-bold text-gold-bright sm:text-3xl">
          {content.title ?? plan.name}
        </h3>
      </div>
      <p lang={language} className="mt-3 text-sm leading-relaxed text-white/65">{content.description}</p>

      <div className="my-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-y border-gold-main/15 py-4">
        {plan.price ? (
          <>
            <span className="font-['Cinzel'] text-3xl font-black text-white">${plan.price}</span>
            <s className="text-sm text-white/50">${plan.oldPrice}</s>
            <span className="ml-auto rounded-full bg-gold-main/10 px-2.5 py-1 text-[10px] font-bold text-gold-bright">{plan.discount}</span>
          </>
        ) : (
          <span className="text-sm text-gold-bright/80">Pricing to be announced</span>
        )}
      </div>

      <ul lang={language} className="grow space-y-2.5 text-sm text-white/75">
        {content.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-gold-main" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={`mailto:Oraclehorizon12@gmail.com?subject=${subject}`}
        aria-label={`Ask about ${course.name} ${plan.name}`}
        className={`mt-6 flex items-center justify-center gap-2 rounded-xl border border-gold-main/40 px-4 py-3 text-xs font-bold tracking-widest uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-main ${isPremium ? 'bg-gold-main text-black hover:bg-gold-bright' : 'text-gold-bright hover:bg-gold-main/10'}`}
      >
        Ask About This Plan <ArrowUpRight aria-hidden="true" size={15} />
      </a>
    </article>
  );
};

export const Courses = () => {
  const [activeCourseId, setActiveCourseId] = useState('tarot');
  const [tarotLanguage, setTarotLanguage] = useState('en');

  const handleTabKey = (event, courseId) => {
    const index = availableCourses.findIndex((course) => course.id === courseId);
    const lastIndex = availableCourses.length - 1;
    const nextIndex = {
      ArrowLeft: index === 0 ? lastIndex : index - 1,
      ArrowRight: index === lastIndex ? 0 : index + 1,
      Home: 0,
      End: lastIndex,
    }[event.key];

    if (!Number.isInteger(nextIndex)) return;

    event.preventDefault();
    setActiveCourseId(availableCourses[nextIndex].id);
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]:enabled')[nextIndex].focus();
  };

  return (
    <section id="courses" aria-labelledby="courses-heading" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 text-[#f0e8d0] sm:px-6">
      <div className="mb-8 text-center sm:mb-10">
        <h2 id="courses-heading" className="font-['Cinzel'] text-3xl font-black tracking-tighter uppercase shimmer-gold md:text-5xl">Our Courses</h2>
        <p className="mt-3 text-sm text-white/65 sm:text-base">Choose an available course to explore its Basic and Premium plans.</p>
      </div>

      <div role="tablist" aria-label="Course categories" className="mx-auto grid max-w-4xl grid-cols-2 gap-2 rounded-2xl border border-gold-main/20 bg-obsidian/80 p-2 sm:grid-cols-4">
        {courseCategories.map((course) => {
          const isSelected = course.id === activeCourseId;
          const Icon = categoryIcons[course.id];
          const tabStyle = course.comingSoon
            ? 'cursor-not-allowed border-gold-main/10 bg-white/[0.02] text-white/55'
            : `cursor-pointer ${isSelected ? 'border-gold-main/50 bg-gold-main/15 text-gold-bright' : 'border-transparent text-white/70 hover:bg-gold-main/5 hover:text-gold-bright'}`;

          return (
            <button
              key={course.id}
              type="button"
              id={`course-tab-${course.id}`}
              role="tab"
              disabled={course.comingSoon}
              aria-selected={isSelected}
              aria-controls={course.comingSoon ? undefined : `course-panel-${course.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={course.comingSoon ? undefined : () => setActiveCourseId(course.id)}
              onKeyDown={course.comingSoon ? undefined : (event) => handleTabKey(event, course.id)}
              className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-main ${tabStyle}`}
            >
              <span className="flex flex-wrap items-center justify-center gap-x-2 font-['Cinzel'] text-xs font-bold sm:text-sm">
                <Icon aria-hidden="true" size={15} className="shrink-0 text-gold-main" />
                {course.name}
              </span>
              {course.comingSoon && (
                <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-gold-bright/75 uppercase">
                  <Lock aria-hidden="true" size={10} /> Coming Soon
                </span>
              )}
            </button>
          );
        })}
      </div>

      {availableCourses.map((course) => {
        const isSelected = course.id === activeCourseId;
        const language = course.id === 'tarot' ? tarotLanguage : 'en';

        return (
          <div
            key={course.id}
            id={`course-panel-${course.id}`}
            role="tabpanel"
            aria-labelledby={`course-tab-${course.id}`}
            hidden={!isSelected}
            tabIndex={0}
            className="mt-8 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-main"
          >
            {isSelected && (
              <>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-['Cinzel'] text-lg font-bold text-gold-bright sm:text-xl">{course.name} Plans</p>
                    <p className="mt-1 text-sm text-white/65">{course.summary}</p>
                  </div>
                  {course.id === 'tarot' && (
                    <div role="group" aria-label="Plan language" className="flex gap-1 rounded-lg border border-gold-main/20 p-1">
                      {languages.map(({ id, label }) => (
                        <button
                          key={id}
                          type="button"
                          lang={id}
                          aria-pressed={tarotLanguage === id}
                          onClick={() => setTarotLanguage(id)}
                          className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-gold-main ${tarotLanguage === id ? 'bg-gold-main/15 text-gold-bright' : 'text-white/65 hover:text-gold-bright'}`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                  {course.plans.map((plan) => <PlanCard key={plan.name} course={course} plan={plan} language={language} />)}
                </div>
              </>
            )}
          </div>
        );
      })}
    </section>
  );
};
