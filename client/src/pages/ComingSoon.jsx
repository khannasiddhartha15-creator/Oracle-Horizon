
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Clock } from 'lucide-react';

export default function ComingSoon() {
  const path = window.location.pathname.toLowerCase();

  const pageContent = {
    '/free-ebook': {
      label: 'A GIFT FOR YOU',
      title: 'Your Free eBook Is on Its Way!',
      description:
        'We are preparing something special for you. Our complimentary eBook will be available soon. Stay tuned!',
    },
    '/blog': {
      label: 'INSIGHTS & INSPIRATION',
      title: 'Wisdom Worth Exploring',
      description:
        'A space for knowledge, insights and inspiration is coming soon. Explore articles on Vastu, Tarot, Astrology and holistic living.',
    },
    '/faq': {
      label: 'HERE TO HELP',
      title: 'Frequently Asked Questions',
      description:
        'We are putting together answers to your most common questions. Our FAQ section will be available soon.',
    },
  };

  const content = pageContent[path] || {
    label: 'COMING SOON',
    title: 'Something Special Is Coming',
    description:
      'We are working on something wonderful. Stay connected with Oracle Horizon!',
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0f0814] px-6 py-20 text-center text-[#f0e8d0]">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af37]/10 blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <div className="mb-8 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10">
            <Sparkles size={34} className="text-[#d4af37]" />
          </div>
        </div>

        <p className="mb-5 text-xs font-bold tracking-[0.45em] text-[#d4af37]">
          {content.label}
        </p>

        <h1 className="mb-7 font-['Cinzel'] text-4xl font-bold leading-tight text-[#fcf6ba] md:text-6xl">
          {content.title}
        </h1>

        <p className="mx-auto mb-10 max-w-2xl font-['Cormorant_Garamond'] text-xl leading-relaxed text-[#f0e8d0]/75 md:text-2xl">
          {content.description}
        </p>

        <div className="mb-10 flex items-center justify-center gap-3 text-sm tracking-[0.2em] text-[#d4af37]">
          <Clock size={17} />
          <span>COMING SOON</span>
        </div>

        <a
          href="/"
          className="inline-flex items-center gap-3 rounded-full border border-[#d4af37]/50 px-8 py-4 text-xs font-bold tracking-[0.2em] text-[#fcf6ba] transition-all duration-300 hover:bg-[#d4af37] hover:text-black"
        >
          <ArrowLeft size={16} />
          BACK TO HOME
        </a>
      </motion.div>
    </main>
  );
}

