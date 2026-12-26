export const projects = [
  {
    id: 'meridiano',
    title: 'Meridiano',
    status: 'in-development',
    technologies: [
      'React',
      'Node.js',
      'Firebase',
      'Stripe',
      'Gemini API',
    ],
    details: {
      stack: [
        'React',
        'Node.js',
        'Firebase Auth',
        'Stripe',
        'Gemini API',
        'RSS',
      ],
    },
    siteUrl: null,
    demoPrivate: true,
    interactiveDemo: {
      src: '/demos/meridiano-demo.html',
    },
    previewImage: {
      src: '/images/meridiano-preview.jpg',
    },
    screenshots: [
      {
        id: 1,
        src: '/images/meridiano-preview.jpg',
      },
    ],
  },
]

export const projectFilters = [
  { id: 'all' },
  { id: 'published' },
  { id: 'in-development' },
]
