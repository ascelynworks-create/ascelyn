export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  outputs: string[];
}

export interface CoreValue {
  index: string;
  title: string;
  description: string;
}

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    title: 'Creative-First Discipline',
    description:
      'Original visual thinking grounded in craft, proportion, and distinctive brand storytelling rather than recycled templates.',
  },
  {
    index: '02',
    title: 'Strategic Clarity',
    description:
      'Every aesthetic choice answers a commercial question—who we are speaking to, what sets the brand apart, and what action follows.',
  },
  {
    index: '03',
    title: 'Technological Fluency',
    description:
      'Modern web architecture, interactive motion, clean analytics pipelines, and search engineering built into the creative process.',
  },
  {
    index: '04',
    title: 'Transparent Execution',
    description:
      'Clear timelines, honest performance reporting, and collaborative sprints where clients see every milestone take shape.',
  },
];

export const WORKING_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Research & Brand Audit',
    description:
      'We immerse ourselves in your category, audience psychology, existing assets, and competitive whitespace to uncover real leverage.',
    outputs: ['Stakeholder Interviews', 'Competitive Landscape', 'Digital & Brand Audit'],
  },
  {
    step: '02',
    title: 'Strategize',
    subtitle: 'Positioning & Architecture',
    description:
      'Insights become a focused roadmap—defining messaging pillars, visual direction, channel mix, and measurable success criteria.',
    outputs: ['Positioning Blueprint', 'Channel Strategy', 'Project Architecture'],
  },
  {
    step: '03',
    title: 'Create',
    subtitle: 'Design, Content & Engineering',
    description:
      'Designers, copywriters, and developers collaborate in unified sprints to craft identities, web platforms, and campaign assets.',
    outputs: ['Identity & UI Systems', 'Web Engineering', 'Campaign Creative'],
  },
  {
    step: '04',
    title: 'Execute',
    subtitle: 'Launch & Integration',
    description:
      'We deploy across web, search, and social channels with full tracking instrumentation, QA verification, and zero-friction handoffs.',
    outputs: ['Production Launch', 'Campaign Activation', 'Tracking & QA'],
  },
  {
    step: '05',
    title: 'Grow',
    subtitle: 'Optimize & Compound',
    description:
      'Post-launch telemetry guides iterative creative testing, conversion optimization, and sustained audience expansion.',
    outputs: ['Performance Analytics', 'Creative Iteration', 'Compounding Scale'],
  },
];
