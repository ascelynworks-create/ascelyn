import { AGENCY_IMAGES } from './assets';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  includes: string[];
  importance: string;
  outcomeFocus: string;
  image: string;
  imageAlt: string;
  iconKey: 'share' | 'search' | 'layout' | 'pen' | 'film' | 'compass';
  theme: 'light' | 'dark';
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'social-media-marketing',
    index: '01',
    title: 'Social Media Marketing',
    shortTitle: 'Social Media Marketing',
    tagline: 'Audience ecosystems engineered for cultural relevance and measurable conversion.',
    description:
      'We architect platform-native social strategies that turn passive scrolls into active brand communities. Every campaign pairs editorial visual storytelling with disciplined paid amplification and audience analytics.',
    includes: [
      'Platform positioning and monthly content architecture',
      'Paid social campaign management and audience segmentation',
      'Creator partnership workflows and community engagement systems',
      'Performance attribution, cohort reporting, and creative testing',
    ],
    importance:
      'Modern buyers evaluate brand credibility through active social proof before ever visiting a website. Consistent, high-craft social presence builds sustained recall and lowers acquisition costs over time.',
    outcomeFocus: 'Community Growth · Paid Reach · Conversion Funnels',
    image: AGENCY_IMAGES.socialContent,
    imageAlt: 'Digital tablets presenting structured azure and monochrome social media feed layouts',
    iconKey: 'share',
    theme: 'light',
  },
  {
    id: 'search-engine-optimization',
    index: '02',
    title: 'Search Engine Optimization',
    shortTitle: 'Search Engine Optimization (SEO)',
    tagline: 'Technical authority and search architecture built for compounding organic demand.',
    description:
      'We treat search visibility as an engineering and editorial discipline. By aligning crawl architecture, structured schema, Core Web Vitals, and high-intent topical content, your brand captures demand without permanent ad dependency.',
    includes: [
      'Technical site audits, indexation hygiene, and schema markup',
      'Search-intent keyword mapping and competitive gap intelligence',
      'On-page semantic optimization and Core Web Vitals tuning',
      'Editorial authority building and organic conversion tracking',
    ],
    importance:
      'Organic search captures users at the exact moment of commercial intent. Unlike paid channels that stop when budgets pause, technical and content SEO compounds equity month after month.',
    outcomeFocus: 'Technical Health · Search Intent · Organic Pipeline',
    image: AGENCY_IMAGES.seoStrategy,
    imageAlt: 'Precision glass prism and dark titanium sculpture refracting azure light beams',
    iconKey: 'search',
    theme: 'dark',
  },
  {
    id: 'website-design-development',
    index: '03',
    title: 'Website Design and Development',
    shortTitle: 'Website Design and Development',
    tagline: 'Flagship web experiences combining architectural UI craft with modern front-end engineering.',
    description:
      'Your website is your primary brand flagship and conversion engine. We design and engineer responsive, accessible, fast-loading digital products tailored around clear user journeys and distinctive brand expression.',
    includes: [
      'UX research, information architecture, and interactive wireframing',
      'Custom visual design systems and responsive UI engineering',
      'Motion choreography, WebGL accents, and micro-interaction design',
      'CRM, analytics, and automated lead-capture integrations',
    ],
    importance:
      'First impressions are formed in milliseconds. A slow, generic template erodes brand trust, whereas a purposeful, custom-engineered web experience increases conversion efficiency across every traffic source.',
    outcomeFocus: 'UX Architecture · Motion Systems · Production Engineering',
    image: AGENCY_IMAGES.webDesign,
    imageAlt: 'Minimalist studio workstation displaying a modern editorial dark-and-azure website interface',
    iconKey: 'layout',
    theme: 'light',
  },
  {
    id: 'graphic-design-branding',
    index: '04',
    title: 'Graphic Design and Branding',
    shortTitle: 'Graphic Design and Branding',
    tagline: 'Cohesive visual identities designed to stand apart across physical and digital touchpoints.',
    description:
      'We craft memorable brand systems anchored by geometric precision, disciplined typography, and scalable visual rules. From foundational marks to complete brand guidelines, every asset speaks with one unmistakable voice.',
    includes: [
      'Brand positioning, verbal identity, and naming architecture',
      'Logo systems, bespoke iconography, and typographic hierarchies',
      'Comprehensive digital and print brand guidelines manuals',
      'Packaging, campaign key visuals, and executive presentation decks',
    ],
    importance:
      'Distinctiveness drives pricing power. In crowded digital markets, a disciplined identity system makes your brand recognizable without needing to read the name.',
    outcomeFocus: 'Identity Systems · Brand Manuals · Visual Direction',
    image: AGENCY_IMAGES.brandingIdentity,
    imageAlt: 'Minimalist monochrome and azure stationery, embossed cards, and brand guidelines book',
    iconKey: 'pen',
    theme: 'dark',
  },
  {
    id: 'content-creation',
    index: '05',
    title: 'Content Creation',
    shortTitle: 'Content Creation',
    tagline: 'Studio-grade visual production, editorial copywriting, and motion narratives.',
    description:
      'Strategy fails without compelling artifacts. Our creative studio produces modular visual assets—short-form motion, editorial photography direction, campaign copy, and interactive narratives—built specifically for modern attention spans.',
    includes: [
      'Campaign art direction and visual asset production pipelines',
      'Short-form motion graphics, product reels, and UI explainers',
      'Conversion copywriting, editorial articles, and brand manifests',
      'Modular multi-format asset kits tailored for web and social channels',
    ],
    importance:
      'Algorithms reward creative quality and audience retention. High-craft content lowers cost-per-click, deepens brand affinity, and gives every marketing channel sharper leverage.',
    outcomeFocus: 'Art Direction · Motion Assets · Editorial Copy',
    image: AGENCY_IMAGES.campaignEditorial,
    imageAlt: 'Modern architectural studio exhibition with typographic posters and digital display screens',
    iconKey: 'film',
    theme: 'light',
  },
  {
    id: 'digital-brand-strategy',
    index: '06',
    title: 'Digital Brand Strategy',
    shortTitle: 'Digital Brand Strategy',
    tagline: 'Research-backed roadmaps uniting positioning, channel selection, and growth analytics.',
    description:
      'Before writing a line of copy or launching an ad set, we align leadership around clarity. We map market whitespace, buyer psychology, channel economics, and phased execution milestones into an actionable digital blueprint.',
    includes: [
      'Market landscape audits and competitor positioning matrices',
      'Ideal customer profiling and multi-touch journey mapping',
      'Integrated omnichannel media planning and KPI frameworks',
      'Quarterly experimentation roadmaps and executive reporting',
    ],
    importance:
      'Tactics without strategy create fragmented noise and wasted budget. A unified digital brand strategy ensures every design, dollar, and campaign reinforces long-term enterprise value.',
    outcomeFocus: 'Market Positioning · Channel Architecture · Growth Roadmaps',
    image: AGENCY_IMAGES.studioCollab,
    imageAlt: 'Creative strategists collaborating over brand architecture boards in a sunlit architectural studio',
    iconKey: 'compass',
    theme: 'dark',
  },
];
