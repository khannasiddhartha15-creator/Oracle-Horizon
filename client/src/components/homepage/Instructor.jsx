import { CheckCircle } from 'lucide-react';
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
  <section id="instructors" aria-labelledby="instructor-heading" className="relative overflow-hidden px-6 py-20 md:py-32">
    <div className="pointer-events-none absolute top-0 right-0 size-125 bg-purple-900/5 blur-[120px]" />

    <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
      <div className="mx-auto aspect-3/4 w-full max-w-100 overflow-hidden rounded-2xl border border-gold-main/20 bg-black shadow-2xl lg:mx-0">
        <img src={instructorImage} alt="" loading="lazy" className="size-full object-cover" />
      </div>

      <div className="space-y-8">
        <div>
          <h2 id="instructor-heading" className="mb-3 font-['Cinzel'] text-xs font-bold tracking-[0.3em] text-gold-main uppercase">
            Meet Your Instructor
          </h2>
          <h3 className="shimmer-gold font-['Cinzel'] text-3xl leading-tight font-bold md:text-5xl">
            Bhawna Sahni
          </h3>
          <p className="mt-3 text-sm font-semibold text-gold-bright/80 sm:text-base">
            Co-Founder – Oracle Horizon Academy
          </p>
        </div>

        <div className="space-y-4 leading-relaxed text-white/75">
          <p>With over 13 years of experience in the field of Tarot, spirituality and energy sciences, Bhawna Sahni brings a wealth of knowledge, practical wisdom and hands-on experience to the world of spiritual learning.</p>
          <p>Her journey is driven by a passion for helping individuals understand energies, develop their intuition and discover the deeper wisdom of ancient spiritual sciences.</p>
          <p>Through her teachings, she aims to make Tarot and Vastu easy to understand, practical to apply and meaningful in everyday life.</p>
        </div>

        <div>
          <h4 className="mb-4 font-['Cinzel'] text-xl font-bold text-gold-bright">Her Expertise</h4>
          <ul className="grid gap-3 sm:grid-cols-2">
            {expertise.map((skill) => (
              <li key={skill} className="flex items-center gap-3 rounded-lg border border-gold-main/15 bg-gold-main/5 px-3 py-2.5 text-sm text-white/80">
                <CheckCircle size={16} aria-hidden="true" className="shrink-0 text-gold-main" />
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <p className="leading-relaxed text-white/75">As the Co-Founder of Oracle Horizon Academy, Bhawna is dedicated to empowering aspiring learners with the knowledge, confidence and skills to explore their spiritual journey and turn their passion into expertise.</p>

        <div className="space-y-4 border-l-2 border-gold-main/50 pl-5">
          <blockquote className="font-['Cormorant_Garamond'] text-2xl leading-snug text-gold-bright italic">
            “Knowledge gives you the foundation, intuition gives you the direction, and practice helps you master the art.”
          </blockquote>
          <p className="font-['Cinzel'] text-xs font-bold tracking-widest text-gold-main">Learn. Evolve. Empower.</p>
        </div>
      </div>
    </div>
  </section>
);
