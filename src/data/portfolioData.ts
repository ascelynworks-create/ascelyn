import { AGENCY_IMAGES } from './assets';

export type PortfolioCategory =
  | 'All'
  | 'Branding'
  | 'Social Media Designs'
  | 'Graphic Design'
  | 'Website Design'
  | 'Digital Campaigns';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  year: string;
  projectType: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  featuredOnHome: boolean;
  aspectLayout: 'wide' | 'standard';
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Branding',
  'Social Media Designs',
  'Graphic Design',
  'Website Design',
  'Digital Campaigns',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'arcana-identity-system',
    title: 'Arcana Monolith — Brand Architecture & Guidelines',
    category: 'Branding',
    year: '2026',
    projectType: 'Concept Showcase · Demonstration Project',
    summary:
      'Complete minimalist identity system pairing deep slate textures, geometric crest construction, and embossed stationery specifications.',
    challenge:
      'Translate a modern luxury concept into a tactile, disciplined visual language that works seamlessly from embossed print collateral to small-scale digital avatars.',
    solution:
      'Constructed a modular A-prism mark paired with strict monochrome and azure-accent color ratios, a linen-bound brand manual, and precision packaging grid templates.',
    deliverables: ['Brand Strategy', 'Logo & Monogram System', 'Print & Packaging Specs', 'Digital Guidelines'],
    image: AGENCY_IMAGES.brandingIdentity,
    imageAlt: 'Minimalist slate stone brand identity stationery and guidelines book for Arcana concept',
    featuredOnHome: true,
    aspectLayout: 'wide',
  },
  {
    id: 'architectura-flagship-web',
    title: 'Architectura — Editorial Web Platform & Design System',
    category: 'Website Design',
    year: '2026',
    projectType: 'Concept Showcase · Demonstration Project',
    summary:
      'High-contrast architectural studio web flagship structured around Swiss-inspired grids, dark obsidian surfaces, and azure navigation accents.',
    challenge:
      'Showcase dense visual portfolios and editorial research articles simultaneously without overwhelming the visitor or sacrificing rapid navigation.',
    solution:
      'Engineered an asymmetric two-zone editorial layout with crisp typographic hierarchy, lazy-loaded high-resolution media frames, and fluid responsive breakpoints.',
    deliverables: ['UX Architecture', 'UI Design System', 'Responsive Prototype', 'Motion Specs'],
    image: AGENCY_IMAGES.webDesign,
    imageAlt: 'Workstation monitor showing Architectura dark grid website design concept',
    featuredOnHome: true,
    aspectLayout: 'wide',
  },
  {
    id: 'azure-mono-social-suite',
    title: 'Minimalist Feed — Multi-Channel Social Design Kit',
    category: 'Social Media Designs',
    year: '2026',
    projectType: 'Concept Showcase · Demonstration Project',
    summary:
      'Cohesive multi-format social media design framework combining architectural photography crops, modular grid templates, and azure brand highlights.',
    challenge:
      'Maintain unmistakable visual continuity across rapid-cadence Instagram carousels, LinkedIn editorial cards, and short-form vertical story sequences.',
    solution:
      'Built a tokenized Figma-ready template system alternating monochrome editorial frames with focused azure typographic anchor posts.',
    deliverables: ['Grid Architecture', 'Carousel Templates', 'Story Motion Frames', 'Tone & Caption Guide'],
    image: AGENCY_IMAGES.socialContent,
    imageAlt: 'Tablets displaying minimalist azure and monochrome social media grid designs',
    featuredOnHome: true,
    aspectLayout: 'standard',
  },
  {
    id: 'prism-search-campaign',
    title: 'Refraction — Precision Search & Growth Campaign Visuals',
    category: 'Digital Campaigns',
    year: '2026',
    projectType: 'Concept Showcase · Demonstration Project',
    summary:
      'Integrated acquisition campaign visual language representing algorithmic clarity, data refraction, and multi-channel visibility.',
    challenge:
      'Communicate abstract technical marketing concepts—search authority, attribution modeling, and conversion velocity—through striking visual metaphors.',
    solution:
      'Developed a custom 3D optical prism visual system deployed across paid social creative, landing page hero banners, and executive campaign decks.',
    deliverables: ['Campaign Concepting', '3D Key Visuals', 'Ad Creative Matrix', 'Landing Page Direction'],
    image: AGENCY_IMAGES.seoStrategy,
    imageAlt: '3D glass prism and titanium sculpture refracting azure light beams for digital campaign concept',
    featuredOnHome: true,
    aspectLayout: 'standard',
  },
  {
    id: 'creative-arc-exhibition',
    title: 'Creative Arc — Large-Format Typography & Poster Series',
    category: 'Graphic Design',
    year: '2026',
    projectType: 'Concept Showcase · Demonstration Project',
    summary:
      'Exhibition-scale typographic poster series and vertical digital signage uniting brutalist editorial hierarchy with subtle azure environmental light.',
    challenge:
      'Command spatial attention in an architectural exhibition hall while preserving refined editorial restraint and instant scannability.',
    solution:
      'Paired oversized condensed headline compositions on textured archival stock with synchronized digital totem displays.',
    deliverables: ['Poster Typography', 'Environmental Graphics', 'Digital Totem UI', 'Exhibition Lighting Spec'],
    image: AGENCY_IMAGES.campaignEditorial,
    imageAlt: 'Gallery exhibition of large-format minimalist typography posters and digital screens',
    featuredOnHome: true,
    aspectLayout: 'wide',
  },
  {
    id: 'nova-studio-rebrand',
    title: 'Nova Studio — Brand Strategy & Collaborative Sprint',
    category: 'Branding',
    year: '2026',
    projectType: 'Concept Showcase · Demonstration Project',
    summary:
      'End-to-end brand positioning sprint, editorial audit, and multi-channel launch blueprint created for an emerging architectural consultancy.',
    challenge:
      'Unify fragmented internal brand decks, client proposals, and digital touchpoints into a single authoritative agency narrative.',
    solution:
      'Facilitated discovery workshops resulting in a refreshed visual system, standardized presentation architecture, and digital launch roadmap.',
    deliverables: ['Discovery Workshop', 'Positioning Matrix', 'Visual Refresh', 'Launch Playbook'],
    image: AGENCY_IMAGES.studioCollab,
    imageAlt: 'Creative directors reviewing Nova brand identity boards in modern studio',
    featuredOnHome: true,
    aspectLayout: 'standard',
  },
];
