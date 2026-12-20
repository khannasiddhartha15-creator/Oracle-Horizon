import basicThumb from '../../assets/Basic.png';
import premiumThumb from '../../assets/Premium.png';

export const courseCategories = [
  {
    id: 'tarot',
    name: 'Tarot',
    summary: 'Learn to interpret the cards and build confidence in your readings.',
    plans: [
      {
        name: 'Basic',
        thumbnail: basicThumb,
        price: 49,
        oldPrice: 99,
        discount: '51% OFF',
        en: {
          description: 'Start with card meanings and simple spreads.',
          features: ['E-book guide', '20+ lectures', 'Card meanings', 'Spreads and community'],
        },
        hi: {
          title: 'बुनियादी',
          description: 'कार्ड के अर्थ और सरल स्प्रेड से अपनी टैरो यात्रा शुरू करें।',
          features: ['ई-बुक गाइड', '20+ व्याख्यान', 'कार्ड के अर्थ', 'स्प्रेड और समुदाय'],
        },
      },
      {
        name: 'Premium',
        thumbnail: premiumThumb,
        price: 199,
        oldPrice: 399,
        discount: '50% OFF',
        en: {
          description: 'Go deeper with guided practice and live masterclasses.',
          features: [
            'Everything in Basic',
            '60+ lectures and premium e-books',
            'Advanced shadow work',
            'Career practice sessions',
            'Live Zoom masterclasses',
            'Certificate of completion',
            'Physical Tarot hamper',
          ],
        },
        hi: {
          title: 'प्रीमियम',
          description: 'मार्गदर्शन, अभ्यास और लाइव मास्टरक्लास से अपनी टैरो समझ बढ़ाएँ।',
          features: [
            'बुनियादी प्लान में शामिल सभी चीज़ें',
            '60+ व्याख्यान और प्रीमियम ई-बुक्स',
            'उन्नत छाया कार्य',
            'कैरियर अभ्यास सत्र',
            'लाइव ज़ूम मास्टरक्लास',
            'पाठ्यक्रम पूरा करने का प्रमाणपत्र',
            'फिजिकल टैरो हैम्पर',
          ],
        },
      },
    ],
  },
  {
    id: 'vastu',
    name: 'Vastu',
    summary: 'Explore these sample plan outlines and contact us for enrollment details.',
    plans: [
      {
        name: 'Basic',
        en: {
          description: 'Get familiar with Vastu principles for everyday spaces.',
          features: ['Vastu Shastra foundations', 'Directions and the five elements', 'Reading a simple floor plan'],
        },
      },
      {
        name: 'Premium',
        en: {
          description: 'Build on the foundations with more detailed layout analysis.',
          features: ['Everything in Basic', 'Residential and workspace layouts', 'Case studies and practical adjustments'],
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
          description: 'Start with the building blocks of a birth chart.',
          features: ['Zodiac signs and planets', 'The twelve houses', 'Birth chart basics'],
        },
      },
      {
        name: 'Premium',
        en: {
          description: 'Practice putting chart elements together into an interpretation.',
          features: ['Everything in Basic', 'Planetary aspects and transits', 'Chart interpretation practice'],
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
          description: 'Explore crystals and their traditional uses in spiritual practice.',
          features: ['Identifying common crystals', 'Crystal care and storage', 'Introducing crystals into a personal ritual'],
        },
      },
      {
        name: 'Premium',
        en: {
          description: 'Develop a more intentional personal practice with crystals.',
          features: ['Everything in Basic', 'Crystal grids and layouts', 'Creating your own reflective rituals'],
        },
      },
    ],
  },
];
