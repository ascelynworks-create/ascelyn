export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  note: string;
}

/**
 * Demonstration Placeholder Statistics
 * ---------------------------------------------------------------------------
 * Replace these editable demonstration values with verified ASCELYN agency
 * metrics once published in production.
 */
export const STATS_DATA: StatMetric[] = [
  {
    id: 'demo-campaigns',
    value: 48,
    suffix: '+',
    label: 'Concept & Campaign Blueprints',
    note: 'Demonstration placeholder metric',
  },
  {
    id: 'demo-channels',
    value: 6,
    suffix: '',
    label: 'Core Digital Disciplines',
    note: 'End-to-end agency capability',
  },
  {
    id: 'demo-retention',
    value: 94,
    suffix: '%',
    label: 'Target Creative Satisfaction',
    note: 'Demonstration benchmark goal',
  },
  {
    id: 'demo-speed',
    value: 14,
    suffix: 'd',
    label: 'Strategy Sprint Turnaround',
    note: 'Editable process benchmark',
  },
];
