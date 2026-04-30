export const sections = [
  {
    id: 'health',
    name: 'Health',
    color: 'var(--c-health)',
    emoji: '🫀',
    tagline: 'Biology you can measure, habits you can keep.',
    description: 'From cardiovascular fitness to metabolic markers, the science of staying biologically young.'
  },
  {
    id: 'supplements',
    name: 'Supplements',
    color: 'var(--c-supplements)',
    emoji: '🌿',
    tagline: 'Evidence-graded, hype-free.',
    description: 'What the trials actually show — and what to skip — for the major longevity compounds.'
  },
  {
    id: 'workouts',
    name: 'Workouts',
    color: 'var(--c-workouts)',
    emoji: '⚡',
    tagline: 'Move like you mean to live to 100.',
    description: 'Zone 2, strength, mobility, VO₂ max — programming for the long game.'
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness',
    color: 'var(--c-mindfulness)',
    emoji: '🌀',
    tagline: 'Attention is the rarest resource.',
    description: 'Practices that lower cortisol, sharpen focus, and rewire the default-mode network.'
  },
  {
    id: 'relaxation',
    name: 'Relaxation',
    color: 'var(--c-relaxation)',
    emoji: '🛁',
    tagline: 'Rest is not a reward — it is the work.',
    description: 'Sleep architecture, parasympathetic recovery, sauna, cold, and the art of doing less.'
  },
  {
    id: 'vacation',
    name: 'Vacation',
    color: 'var(--c-vacation)',
    emoji: '🌊',
    tagline: 'Time off is preventative medicine.',
    description: 'Travel rituals and slow getaways that compress a decade of stress into a single exhale.'
  },
  {
    id: 'financial',
    name: 'Financial',
    color: 'var(--c-financial)',
    emoji: '🪴',
    tagline: 'Compounding works on portfolios and people.',
    description: 'Plan for 100 years of life: longevity-aware investing, healthcare runway, time-as-asset.'
  },
  {
    id: 'literature',
    name: 'Literature',
    color: 'var(--c-literature)',
    emoji: '📚',
    tagline: 'The reading list of a long life.',
    description: 'Books that reframe ageing — biology, philosophy, memoir, fiction — annotated and ranked.'
  }
];

export const sectionById = (id) => sections.find((s) => s.id === id);
