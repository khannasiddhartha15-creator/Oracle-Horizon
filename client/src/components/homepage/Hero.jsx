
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
    if (!track) return;

    const current = Math.round(track.scrollLeft / track.clientWidth);
    const next = (current + direction + slides.length) % slides.length;

    track.scrollTo({
      left: next * track.clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative z-10 w-full m-0 p-0"
    >
      {/* SEO HEADING */}
      <h1 id="hero-heading" className="sr-only">
        Ancient Wisdom. Practical Learning. A Better Understanding of Life.
      </h1>

      {/* MOBILE HERO */}
      <div className="relative isolate flex min-h-[600px] flex-col justify-end overflow-hidden rounded-b-2xl md:hidden">

        <img
          src={slides[0].image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 size-full object-cover object-right"
        />

        {/* Bottom readability overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f0814] from-35% via-[#0f0814]/75 via-60% to-[#0f0814]/5"
        />

        {/* Top readability overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-[#0f0814]/90 to-transparent"
        />

        {/* MOBILE CONTENT */}
        <div className="px-6 pb-9 pt-28">

          <p
            aria-hidden="true"
            className="text-[clamp(1.9rem,8.5vw,2.6rem)] leading-[1.12] font-extrabold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
          >
            <span className="block">Ancient Wisdom.</span>
            <span className="block">Practical Learning.</span>
            <span className="block text-[#f2b84b]">
              A Better Understanding of Life.
            </span>
          </p>

          <div
            aria-hidden="true"
            className="my-5 flex items-center gap-3 text-gold-main before:h-px before:flex-1 before:bg-gold-main/70 after:h-px after:flex-1 after:bg-gold-main/70"
          >
            ✦
          </div>

          <p className="mb-6 text-[1.05rem] leading-relaxed text-[#f0e8d0]">
            Explore the timeless knowledge of Vastu, Tarot, Numerology,
            Astrology and more.
          </p>

          <a
            href="#courses"
            className="inline-block rounded-full bg-gradient-to-r from-[#f7c85a] to-[#d9a233] px-7 py-4 font-extrabold text-[#1a1208] shadow-[0_0_20px_rgba(212,175,55,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
          >
            Explore Our Courses →
          </a>
        </div>
      </div>

      {/* DESKTOP / TABLET HERO */}
      <div className="hidden md:block w-full m-0 p-0">

        <div
          ref={slider}
          className="flex w-full snap-x snap-mandatory overflow-x-auto rounded-b-2xl scroll-smooth"
        >
          {slides.map(({ image, alt, width, height, courseLink }, index) => (
            <div
              key={image}
              className="relative w-full shrink-0 snap-start overflow-hidden"
            >
              <img
                src={image}
                alt={alt}
                width={width}
                height={height}
                fetchPriority={index === 0 ? 'high' : undefined}
                className="block h-auto w-full object-cover"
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
            <button
              type="button"
              onClick={() => moveSlide(-1)}
              aria-label="Previous slide"
              className="rounded-full border border-gold-main/30 p-2"
            >
              <ChevronLeft aria-hidden="true" size={20} />
            </button>

            <button
              type="button"
              onClick={() => moveSlide(1)}
              aria-label="Next slide"
              className="rounded-full border border-gold-main/30 p-2"
            >
              <ChevronRight aria-hidden="true" size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
