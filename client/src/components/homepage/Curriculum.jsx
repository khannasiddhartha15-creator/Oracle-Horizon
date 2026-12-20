
{/* PREMIUM BOTTOM CALL TO ACTION */}
<motion.div
  initial={{ opacity: 0, y: 35 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="relative mt-20"
>
  <div className="group relative isolate overflow-hidden rounded-[30px] border border-gold-main/25 bg-[#0d0c09] px-6 py-14 text-center shadow-[0_15px_60px_rgba(0,0,0,0.35)] sm:px-12 sm:py-20">

    {/* AMBIENT GOLDEN GLOW */}
    <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[420px] -translate-x-1/2 rounded-full bg-gold-main/10 blur-[100px]" />
    <div className="pointer-events-none absolute -bottom-40 right-0 -z-10 size-80 rounded-full bg-gold-main/5 blur-[90px]" />

    {/* DECORATIVE CIRCLES */}
    <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-main/[0.07] sm:size-[420px]" />
    <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-main/[0.05] sm:size-[330px]" />

    {/* TOP DECORATIVE ICON */}
    <div className="mx-auto mb-7 flex size-16 items-center justify-center rounded-full border border-gold-main/30 bg-gold-main/[0.07] shadow-[0_0_35px_rgba(212,175,55,0.12)] transition-transform duration-700 group-hover:scale-110">
      <Sparkles size={27} strokeWidth={1.2} className="text-gold-bright" />
    </div>

    {/* EYEBROW */}
    <div className="mb-5 flex items-center justify-center gap-3">
      <span className="h-px w-9 bg-gradient-to-r from-transparent to-gold-main/70" />
      <span className="font-['Cinzel'] text-[10px] font-bold uppercase tracking-[0.35em] text-gold-main">
        YOUR JOURNEY STARTS HERE
      </span>
      <span className="h-px w-9 bg-gradient-to-l from-transparent to-gold-main/70" />
    </div>

    {/* MAIN HEADING */}
    <h3 className="mx-auto max-w-3xl font-['Cinzel'] text-2xl font-bold leading-tight tracking-wide text-white sm:text-3xl md:text-5xl">
      Your Journey to
      <span className="mt-2 block text-gold-bright">
        Knowledge & Discovery
      </span>
      Begins Here.
    </h3>

    {/* DESCRIPTION */}
    <p className="mx-auto mt-6 max-w-xl font-['Cormorant_Garamond'] text-lg italic leading-relaxed text-white/60 sm:text-xl">
      Take the first step towards knowledge, clarity and personal growth.
      Discover a learning experience that inspires you to explore your potential.
    </p>

    {/* CTA BUTTON */}
    <div className="mt-9">
      <a
        href="https://oracle-horizon-dblzzwomu-siddhartha-khannas-projects.vercel.app/#courses"
        className="group/button relative inline-flex items-center justify-center gap-4 overflow-hidden rounded-sm bg-gold-main px-8 py-4 font-['Cinzel'] text-[10px] font-black tracking-[0.2em] text-black shadow-[0_5px_30px_rgba(212,175,55,0.18)] transition-all duration-500 hover:-translate-y-1 hover:bg-gold-bright hover:shadow-[0_8px_40px_rgba(212,175,55,0.35)] sm:px-10 sm:py-5"
      >
        <span>EXPLORE OUR COURSES</span>
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover/button:translate-x-2"
        />
      </a>
    </div>

    {/* BOTTOM SUPPORTING LINE */}
    <p className="mt-7 font-['Cinzel'] text-[9px] tracking-[0.2em] text-white/35">
      DISCOVER • LEARN • TRANSFORM
    </p>

    {/* BOTTOM GOLD ACCENT */}
    <div className="absolute bottom-0 left-1/2 h-[2px] w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-main/70 to-transparent" />

  </div>
</motion.div>
