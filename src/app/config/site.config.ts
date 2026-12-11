/**
 * SINGLE SOURCE OF TRUTH FOR ARASAN HANDICRAFTS
 * ---------------------------------------------------------------------------
 * Update your business details and editable page copy here. Every page,
 * button, WhatsApp link, map embed, and footer reads exclusively from this file.
 *
 * Replace all placeholder values (like "+91 XXXXX XXXXX" and "ADD ADDRESS HERE")
 * before publishing.
 */

import { SiteImageSlot } from '../data/site-images.generated';

export interface BusinessHour {
  readonly days: string;
  readonly hours: string;
}

export interface SocialLinks {
  readonly instagram: string;
  readonly facebook: string;
  readonly youtube: string;
}

export interface CraftTileConfig {
  readonly title: string;
  readonly slot: SiteImageSlot;
  readonly categoryMatch: string;
}

export interface GenerationItemConfig {
  readonly label: string;
  readonly title: string;
  readonly titleTa: string;
  readonly description: string;
  readonly descriptionTa: string;
  /** Optional fields — leave empty ('') to keep hidden until ready. */
  readonly name: string;
  readonly years: string;
  readonly photoUrl: string;
}

export interface AboutSectionConfig {
  readonly eyebrow: string;
  readonly eyebrowTa: string;
  readonly title: string;
  readonly titleTa: string;
  readonly paragraph1: string;
  readonly paragraph1Ta: string;
  readonly paragraph2: string;
  readonly paragraph2Ta: string;
  readonly signatureLine: string;
  readonly signaturePhrases: readonly string[];
  readonly signatureLineTa: string;
  readonly highlights: readonly string[];
  readonly generations: readonly GenerationItemConfig[];
  readonly whatWeCreate: {
    readonly eyebrow: string;
    readonly eyebrowTa: string;
    readonly heading: string;
    readonly headingTa: string;
    readonly items: readonly {
      readonly title: string;
      readonly titleTa: string;
      readonly description: string;
      readonly icon: 'craft' | 'gopuram' | 'diamond';
    }[];
  };
  readonly closingCta: {
    readonly heading: string;
    readonly headingTa: string;
    readonly body: string;
    readonly bodyTa: string;
    readonly primaryLabel: string;
    readonly secondaryLabel: string;
  };
}

export interface WhyChooseItemConfig {
  readonly title: string;
  readonly description: string;
  readonly icon: 'diamond' | 'gopuram' | 'handshake' | 'shield-check';
}

export interface SiteConfig {
  readonly businessName: string;
  readonly businessNameTa: string;
  readonly tagline: string;
  readonly taglineTa: string;
  readonly phone: string;
  /** International format, digits only (e.g. "919876543210"). */
  readonly whatsappNumber: string;
  readonly whatsappDefaultGreeting: string;
  readonly email: string;
  readonly address: string;
  /**
   * Paste the `src` URL from Google Maps -> Share -> Embed a map.
   * Leave empty ('') to hide the embedded map until ready.
   */
  readonly googleMapsEmbedUrl: string;
  /** Optional direct Google Maps URL for the "Visit" card action. */
  readonly googleMapsUrl: string;
  readonly businessHours: readonly BusinessHour[];
  /** Leave any social URL empty ('') to omit that icon until your profile is ready. */
  readonly socialLinks: SocialLinks;
  readonly homeCopy: {
    readonly heroEyebrow: string;
    readonly heroHeadline: string;
    readonly heroSubline: string;
    readonly heroCtaLabel: string;
    readonly heroWhatsappCtaLabel: string;
    readonly heroTrustItems: readonly string[];
    readonly heroIntro: string;
    readonly aboutEyebrow: string;
    readonly aboutTeaserHeading: string;
    readonly aboutTeaserBody: string;
    readonly craftEyebrow: string;
    readonly craftHeading: string;
    readonly craftTiles: readonly CraftTileConfig[];
    readonly customOrderNotice: {
      readonly eyebrow: string;
      readonly heading: string;
      readonly description: string;
      readonly ctaLabel: string;
    };
    readonly whyEyebrow: string;
    readonly whyChooseItems: readonly WhyChooseItemConfig[];
    readonly values: readonly {
      readonly title: string;
      readonly titleTa: string;
      readonly description: string;
      readonly icon: 'craft' | 'quality' | 'authentic' | 'care';
    }[];
    readonly ctaHeading: string;
    readonly ctaBody: string;
    readonly ctaButtonLabel: string;
  };
  readonly aboutCopy: {
    readonly storyHeading: string;
    readonly storyParagraphs: readonly string[];
    readonly workshopCaption: string;
    readonly mission: string;
    readonly vision: string;
    readonly valuesSummary: string;
    readonly processSteps: readonly {
      readonly step: string;
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly about: AboutSectionConfig;
}

export const SITE_CONFIG: SiteConfig = {
  businessName: 'Arasan Handicrafts',
  businessNameTa: 'அரசன் ஹேண்டிகிராப்ஸ்',
  tagline: 'Quality is our uniqueness',
  taglineTa: 'தரம் எங்களின் தனித்துவம்',

  phone: '+91 86100 65352',
  whatsappNumber: '918610065352',
  whatsappDefaultGreeting:
    'Vanakkam Arasan Handicrafts! I would like to know more about your handcrafted temple decorations and craft pieces.',

  email: 'arasanhandicraftsmdu@gmail.com',
  address: 'Madurai, Tamil Nadu 625001',

  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=W478%2BH9%20Madurai%2C%20Tamil%20Nadu&z=16&output=embed',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=W478%2BH9%20Madurai%2C%20Tamil%20Nadu',

  businessHours: [
    { days: 'Monday – Saturday', hours: 'ADD HOURS (e.g. 9:30 AM – 8:00 PM)' },
    { days: 'Sunday', hours: 'ADD HOURS OR CLOSED' },
  ],

  socialLinks: {
    instagram: '',
    facebook: '',
    youtube: '',
  },

  homeCopy: {
    heroEyebrow: 'TRADITION',
    heroHeadline: 'Tradition. Crafted to Perfection.',
    heroSubline: 'Exquisite temple decorations. Timeless craftsmanship.',
    heroCtaLabel: 'Explore our Craft',
    heroWhatsappCtaLabel: 'Enquire on WhatsApp',
    // Editable 3 mini trust items shown in desktop hero (no invented stats)
    heroTrustItems: ['Madurai Heritage', 'Made to Order Only', 'Quality Checked'],
    // Editable hero & about teaser copy — review and update before publishing
    heroIntro:
      'Arasan Handicrafts, Madurai, specializes in traditional temple decorations, premium fabrics and beautifully crafted materials.',

    aboutEyebrow: 'ABOUT US',
    aboutTeaserHeading: 'Made with devotion.',
    aboutTeaserBody:
      'Arasan Handicrafts, Madurai, specializes in traditional temple decorations, premium fabrics and beautifully crafted materials.',

    craftEyebrow: 'OUR CRAFT',
    craftHeading: 'Our Craft. Your Tradition.',
    craftTiles: [
      {
        title: 'Temple Umbrellas',
        slot: 'craft-temple-umbrellas',
        categoryMatch: 'Temple Umbrellas',
      },
      {
        title: 'Chariot Decorations',
        slot: 'craft-chariot-decorations',
        categoryMatch: 'Chariot Decorations',
      },
      {
        title: 'Fur & Velvet Fabrics',
        slot: 'craft-fur-velvet-fabrics',
        categoryMatch: 'Fur & Velvet Fabrics',
      },
      {
        title: 'Decorative Materials',
        slot: 'craft-decorative-materials',
        categoryMatch: 'Decorative Materials',
      },
    ],

    customOrderNotice: {
      eyebrow: 'MADE TO ORDER',
      heading: 'Crafted Your Way.',
      description:
        'No Ready-Made Products. Every Creation Is Specially Customized to Your Requirements.',
      ctaLabel: 'Discuss Custom Order',
    },

    whyEyebrow: 'WHY CHOOSE US',
    // Editable Why Choose Us items
    whyChooseItems: [
      {
        title: 'Quality Materials',
        description:
          'Selected velvet, zari trims, brass fittings, and enduring finishes.',
        icon: 'diamond',
      },
      {
        title: 'Traditional Craftsmanship',
        description:
          'Shaped by temple-art proportions and time-honoured South Indian techniques.',
        icon: 'gopuram',
      },
      {
        title: 'Custom-Made Designs',
        description:
          'Tailored dimensions, colours, and motifs for your temple or festival.',
        icon: 'handshake',
      },
      {
        title: 'Reliable Service',
        description:
          'Clear communication, careful inspection, and dependable dispatch.',
        icon: 'shield-check',
      },
    ],

    values: [
      {
        title: 'Handcrafted',
        titleTa: 'கைவினைத் திறன்',
        description:
          'Editable: Individually shaped and finished by skilled craftspeople rather than mass-produced.',
        icon: 'craft',
      },
      {
        title: 'Quality-Checked',
        titleTa: 'தர உறுதி',
        description:
          'Editable: Every piece is inspected closely for finish, balance, and lasting durability.',
        icon: 'quality',
      },
      {
        title: 'Authentic Roots',
        titleTa: 'பாரம்பரியம்',
        description:
          'Editable: Inspired by classical temple motifs, royal emblems, and timeless regional artistry.',
        icon: 'authentic',
      },
      {
        title: 'Made with Care',
        titleTa: 'அக்கறையுடன் உருவாக்கம்',
        description:
          'Editable: Thoughtful packaging and personal guidance from enquiry to doorstep delivery.',
        icon: 'care',
      },
    ],

    ctaHeading: "Let's Create Something Beautiful",
    ctaBody: 'For enquiries and custom orders, get in touch with us.',
    ctaButtonLabel: 'Contact Us',
  },

  aboutCopy: {
    storyHeading: 'Made with Devotion',
    storyParagraphs: [
      'Editable paragraph 1: Arasan Handicrafts, Madurai, specializes in traditional temple decorations, premium fabrics and beautifully crafted materials.',
      'Editable paragraph 2: Share how your workshop preserves temple umbrella crafting, chariot adornments, and rich ceremonial textiles with unhurried attention to detail.',
    ],
    workshopCaption:
      'Add `about-fabric.jpg` in public/images/site/ to display your workshop or fabric photograph here.',
    mission:
      'Editable Mission: To preserve authentic temple and ceremonial craftsmanship while delivering heirloom-grade pieces built to last.',
    vision:
      'Editable Vision: To bring the sacred warmth and royal dignity of South Indian artistry into temples, processions, and homes everywhere.',
    valuesSummary:
      'Editable Values: Honest materials, patient hand-finishing, transparent guidance, and "Quality is our uniqueness" in every detail.',
    processSteps: [
      {
        step: '01',
        title: 'Material Selection',
        description:
          'Editable step: Sourcing rich velvet, zari embroidery threads, brass fittings, and seasoned frames.',
      },
      {
        step: '02',
        title: 'Traditional Shaping',
        description:
          'Editable step: Hand-assembling umbrellas, chariot drapes, and motifs to temple proportions.',
      },
      {
        step: '03',
        title: 'Fine Detailing & Finish',
        description:
          'Editable step: Careful stitching, tassel tying, and ornamental trimming by experienced artisans.',
      },
      {
        step: '04',
        title: 'Quality Inspection',
        description:
          'Editable step: Final inspection against our "Quality is our uniqueness" standard before dispatch.',
      },
    ],
  },

  about: {
    eyebrow: 'OUR STORY',
    eyebrowTa: '', // ADD TAMIL TEXT
    title: 'Our Story',
    titleTa: '', // ADD TAMIL TEXT
    paragraph1:
      'Rooted in tradition and shaped by three generations of craftsmanship, Arasan Handicrafts brings creativity and quality together. Based in Madurai, we specialize in customized handicrafts, temple decorations, and traditional creations.',
    paragraph1Ta: '', // ADD TAMIL TEXT
    paragraph2:
      'Every piece is thoughtfully crafted to turn your ideas into something unique.',
    paragraph2Ta: '', // ADD TAMIL TEXT
    signatureLine: 'Three Generations. One Legacy. Endless Creativity.',
    signaturePhrases: ['Three Generations.', 'One Legacy.', 'Endless Creativity.'],
    signatureLineTa: '', // ADD TAMIL TEXT
    highlights: [
      'Madurai',
      'Customized Handicrafts',
      'Temple Decorations',
      'Traditional Creations',
    ],
    generations: [
      {
        label: 'Generation 1',
        title: 'First Generation',
        titleTa: '', // ADD TAMIL TEXT
        description: 'ADD A SHORT LINE ABOUT THIS GENERATION',
        descriptionTa: '', // ADD TAMIL TEXT
        name: '',
        years: '',
        photoUrl: '',
      },
      {
        label: 'Generation 2',
        title: 'Second Generation',
        titleTa: '', // ADD TAMIL TEXT
        description: 'ADD A SHORT LINE ABOUT THIS GENERATION',
        descriptionTa: '', // ADD TAMIL TEXT
        name: '',
        years: '',
        photoUrl: '',
      },
      {
        label: 'Generation 3',
        title: 'Third Generation',
        titleTa: '', // ADD TAMIL TEXT
        description: 'ADD A SHORT LINE ABOUT THIS GENERATION',
        descriptionTa: '', // ADD TAMIL TEXT
        name: '',
        years: '',
        photoUrl: '',
      },
    ],
    whatWeCreate: {
      eyebrow: 'WHAT WE CREATE',
      eyebrowTa: '', // ADD TAMIL TEXT
      heading: 'Made to Turn Your Ideas into Something Unique',
      headingTa: '', // ADD TAMIL TEXT
      items: [
        {
          title: 'Customized Handicrafts',
          titleTa: '', // ADD TAMIL TEXT
          description:
            'Editable description: Tailor-made handcrafted pieces shaped to your specifications.',
          icon: 'craft',
        },
        {
          title: 'Temple Decorations',
          titleTa: '', // ADD TAMIL TEXT
          description:
            'Editable description: Traditional umbrellas, chariot adornments, and sacred decor.',
          icon: 'gopuram',
        },
        {
          title: 'Traditional Creations',
          titleTa: '', // ADD TAMIL TEXT
          description:
            'Editable description: Timeless South Indian festive and ceremonial creations.',
          icon: 'diamond',
        },
      ],
    },
    closingCta: {
      heading: "Let's Create Something Beautiful",
      headingTa: '', // ADD TAMIL TEXT
      body: 'Share your idea and we will craft it for you.',
      bodyTa: '', // ADD TAMIL TEXT
      primaryLabel: 'Contact Us',
      secondaryLabel: 'View Our Craft',
    },
  },
};

export function buildWhatsAppUrl(message?: string): string {
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(message || SITE_CONFIG.whatsappDefaultGreeting);
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildTelHref(): string {
  const cleaned = SITE_CONFIG.phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned || '+910000000000'}`;
}

export function buildMailtoHref(subject?: string, body?: string): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  const query = params.length ? `?${params.join('&')}` : '';
  return `mailto:${SITE_CONFIG.email}${query}`;
}
