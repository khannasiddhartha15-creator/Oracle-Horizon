
import basicThumb from '../../assets/Basic.png';
import premiumThumb from '../../assets/Premium.png';
import tarotCover from '../../assets/tarotcover.png';

export const courseCategories = [
  {
    id: 'tarot',
    name: 'Tarot',
    summary:
      'Explore tarot reading and develop confidence in your interpretations.',
    plans: [
      {
        name: 'Advanced Tarot Card Reading',
        title: 'Master the Art of Tarot',
        thumbnail: tarotCover,
        price: 25999,
        oldPrice: 35000,
        discount: '26% OFF',
        instructor: 'Bhawna Sahni',
        language: 'Hinglish',
        en: {
          description:
            'Go beyond individual card meanings and develop a more confident, connected approach to tarot reading.',
          features: [],
        },
      },
    ],
  },

  {
    id: 'vastu',
    name: 'Vastu',
    summary:
      'Explore these sample plan outlines and contact us for enrollment details.',
    plans: [
      {
        name: 'Advanced',
        thumbnail: basicThumb,
        en: {
          description:
            'Get familiar with Vastu principles for everyday spaces.',
          features: [
            'Vastu Shastra foundations',
            'Directions and the five elements',
            'Reading a simple floor plan',
          ],
        },
      },
      {
        name: 'Premium',
        thumbnail: premiumThumb,
        en: {
          description:
            'Build on the foundations with more detailed layout analysis.',
          features: [
            'Everything in Advanced',
            'Residential and workspace layouts',
            'Case studies and practical adjustments',
          ],
        },
      },
    ],
  },

  {
    id: 'astrology',
    name: 'Astrology',
    comingSoon: true,
    summary: 'A preview of the plans. Enrollment is not open yet.',
    plans: [
      {
        name: 'Basic',
        en: {
          description:
            'Start with the building blocks of a birth chart.',
          features: [
            'Zodiac signs and planets',
            'The twelve houses',
            'Birth chart basics',
          ],
        },
      },
      {
        name: 'Premium',
        en: {
          description:
            'Practice putting chart elements together into an interpretation.',
          features: [
            'Everything in Basic',
            'Planetary aspects and transits',
            'Chart interpretation practice',
          ],
        },
      },
    ],
  },

  {
    id: 'crystal-healing',
    name: 'Crystal Healing',
    comingSoon: true,
    summary: 'A preview of the plans. Enrollment is not open yet.',
    plans: [
      {
        name: 'Basic',
        en: {
          description:
            'Explore crystals and their traditional uses in spiritual practice.',
          features: [
            'Identifying common crystals',
            'Crystal care and storage',
            'Introducing crystals into a personal ritual',
          ],
        },
      },
      {
        name: 'Premium',
        en: {
          description:
            'Develop a more intentional personal practice with crystals.',
          features: [
            'Everything in Basic',
            'Crystal grids and layouts',
            'Creating your own reflective rituals',
          ],
        },
      },
    ],
  },
];
