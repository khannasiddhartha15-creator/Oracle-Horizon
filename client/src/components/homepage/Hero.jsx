import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ancientWisdomBanner from '../../assets/hero-ancient-wisdom.jpg';

const slides = [
  {
    image: ancientWisdomBanner,
    alt: 'Explore the timeless knowledge of Vastu, Tarot, Numerology, Astrology, and more.',
    width: 1672,
    height: 941,
    courseLink: true,
  },
];

const Hero = () => {
  const slider = useRef(null);
  const hasMultipleSlides = slides.length > 1;

  const moveSlide = (direction) => {
    const track = slider.current;
    const current = Math.round(track.scrollLeft / track.clientWidth);
    const next = (current + direction + slides.length) % slides.length;
    track.scrollTo({ left: next * track.clientWidth });
  };

  return (
    <section aria-labelledby="hero-heading" className="relative z-10 pt-20 pb-10 md:pt-28 md:pb-16">
      {/* MOBILE ONLY: cropped photo (the text is real text below, so it stays readable on phones) */}
      <div
        aria-hidden="true"
        className="relative aspect-[8/7] overflow-hidden md:hidden [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_70%,transparent)]"
      >
        <img
          src={slides[0].image}
          alt=""
          width={slides[0].width}
          height={slides[0].height}
          className="absolute right-0 bottom-0 h-[170%] w-auto max-w-none"
        />
      </div>

      {/* Headline: visible text on mobile, hidden (but kept for Google) on desktop */}
      <div className="-mt-6 px-6 md:mt-0 md:p-0">
        <h1
          id="hero-heading"
          className="text-[clamp(1.9rem,8.5vw,2.6rem)] leading-[1.12] font-extrabold text-white md:sr-only"
        >
          <span className="block">Ancient Wisdom.</span>
          <span className="block">Practical Learning.</span>
          <span className="block text-[#f2b84b]">A Better Understanding of Life.</span>
        </h1>

        {/* MOBILE ONLY: divider, paragraph and button */}
        <div className="md:hidden">
          <div
            aria-hidden="true"
            className="my-5 flex items-center gap-3 text-gold-main before:h-px before:flex-1 before:bg-gold-main/70 after:h-px after:flex-1 after:bg-gold-main/70"
          >
            ✦
          </div>
          <p className="mb-6 text-[1.05rem] leading-relaxed text-[#f0e8d0]">
            Explore the timeless knowledge of Vastu, Tarot, Numerology, Astrology and more.
          </p>
          <a
            href="#courses"
            className="inline-block rounded-full bg-linear-to-r from-[#f7c85a] to-[#d9a233] px-7 py-4 font-extrabold text-[#1a1208] shadow-[0_0_20px_rgba(212,175,55,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
          >
            Explore Our Courses →
          </a>
        </div>
      </div>

      {/* TABLET / DESKTOP: the full banner image */}
      <div className="hidden md:block">
        <div ref={slider} className="flex snap-x snap-mandatory overflow-x-auto motion-safe:scroll-smooth">
          {slides.map(({ image, alt, width, height, courseLink }, index) => (
            <div key={image} className="relative w-full shrink-0 snap-start">
              <img
                src={image}
                alt={alt}
                width={width}
                height={height}
                fetchPriority={index === 0 ? 'high' : undefined}
                className="block h-auto w-full"
              />
              {courseLink && (
                <a
                  href="#courses"
                  aria-label="Explore our courses"
                  className="absolute top-[67%] left-[6.2%] h-[9%] min-h-6 w-[28.9%] -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
                />
              )}
            </div>
          ))}
        </div>

        {hasMultipleSlides && (
          <div className="mt-4 flex justify-center gap-3 text-gold-bright">
            <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous slide" className="rounded-full border border-gold-main/30 p-2">
              <ChevronLeft aria-hidden="true" size={20} />
            </button>
            <button type="button" onClick={() => moveSlide(1)} aria-label="Next slide" className="rounded-full border border-gold-main/30 p-2">
              <ChevronRight aria-hidden="true" size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
