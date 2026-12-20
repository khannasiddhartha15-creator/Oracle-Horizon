import { ArrowRight, BookOpen, CheckCircle, Clock, Globe, GraduationCap, Star } from 'lucide-react';

const stats = [
  { icon: GraduationCap, value: '10,000+', label: 'Alumni' },
  { icon: Clock, value: '200+', label: 'Course Hours' },
  { icon: CheckCircle, value: '98%', label: 'Success Rate' },
  { icon: Globe, value: '50+', label: 'Countries' },
];

export const EnrollmentLinks = () => (
  <div className="relative z-10 mx-auto flex max-w-6xl justify-center px-6 pb-12 text-center md:pb-16">
    <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
      <a href="#courses" className="group flex items-center justify-center gap-3 rounded-sm bg-gold-main px-8 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.2em] text-black shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all hover:bg-gold-bright hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]">
        ENROLL NOW <ArrowRight aria-hidden="true" size={14} className="transition-transform group-hover:translate-x-1" />
      </a>
      <a href="#curriculum" className="flex items-center justify-center gap-3 rounded-sm border border-gold-main/40 bg-transparent px-8 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.2em] text-gold-main backdrop-blur-md transition-all hover:border-gold-main hover:bg-gold-main/5">
        <BookOpen aria-hidden="true" size={14} /> VIEW CURRICULUM
      </a>
    </div>
  </div>
);

export const StudentRatings = () => (
  <section id="testimonials" aria-label="Student ratings" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 pb-16 text-center md:pb-20">
    <div className="glass-study-panel flex flex-col items-center gap-4 rounded-2xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <div aria-hidden="true" className="flex items-center -space-x-3">
          {[1, 2, 3, 4].map((avatar) => (
            <div key={avatar} className="size-10 overflow-hidden rounded-full border-2 border-obsidian bg-gold-main/20">
              <img src={`https://i.pravatar.cc/150?u=${avatar}`} alt="" loading="lazy" className="size-full object-cover opacity-80 grayscale transition-all hover:grayscale-0" />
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
            <Star key={rating} size={14} className={rating <= 4 ? 'fill-current text-gold-main' : 'text-gold-main/30'} />
          ))}
        </div>
        <span className="text-xs font-bold tracking-widest text-gold-main/80">4.5/5 STUDENT RATING</span>
      </div>
    </div>
  </section>
);

export const CourseStats = () => (
  <section aria-label="Academy statistics" className="relative z-10 mx-auto max-w-6xl px-6 pt-10 text-center md:pt-14">
    <dl className="grid w-full grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
      {stats.map(({ icon: Icon, value, label }) => (
        <div key={label} className="glass-study-panel group flex flex-col items-center rounded-2xl p-5 transition-all duration-500 hover:border-gold-main/50 sm:p-8">
          <Icon aria-hidden="true" size={20} className="mb-4 text-gold-main/40 transition-all duration-500 group-hover:scale-110 group-hover:text-gold-main" />
          <dt className="order-last text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase group-hover:text-gold-main/60">{label}</dt>
          <dd className="mb-1 font-['Cinzel'] text-2xl font-bold text-gold-bright">{value}</dd>
        </div>
      ))}
    </dl>
  </section>
);
