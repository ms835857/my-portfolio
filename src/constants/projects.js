export const projects = [
{
  "title": "Z-Tour · Explore Pakistan",
  "domainCategory": "dev",
  "projectType": "university projects",
  "category": "university projects",
  "img": "./assets/images/tour-preview.jpg",
  "media": [
    "./assets/images/tour-preview.jpg"
  ],
  "featured": true,
  "badge": "University project",
  "role": "React developer",
  "timeline": "Prototype",
  "description": "Navigate a 3D graph of Pakistan and compare sample trips across 101 destinations.",
  "challenge": {
    "paragraphs": [
      "Travelers need to compare packages without opening dozens of separate pages."
    ]
  },
  "solution": {
    "paragraphs": [
      "Three.js renders a galaxy of six travel themes. D3 positions destinations around each theme, and travelers can filter the results. Each package shows group size, difficulty and included services. This university prototype uses sample prices and does not process bookings."
    ]
  },
  "keyFeatures": [
    "101 destinations and 307 sample trips",
    "Interactive hubs and trip filters",
    "Compare package prices and durations"
  ],
  "techStack": [
    "React",
    "Three.js",
    "D3 Force",
    "Tailwind CSS"
  ],
  "links": {
    "live": "https://ms835857.github.io/z-tour/",
    "github": "https://github.com/ms835857/z-tour"
  }
},
{
  "title": "Facebook Page Bot",
  "domainCategory": "dev",
  "projectType": "personal projects",
  "category": "personal projects",
  "img": "./assets/images/facebook-bot.svg",
  "media": [
    "./assets/images/facebook-bot.svg"
  ],
  "featured": true,
  "badge": "In development",
  "role": "Developer",
  "timeline": "Work in progress",
  "description": "A workspace for reviewing drafts and scheduling content across Facebook Pages. Still in development.",
  "challenge": {
    "paragraphs": [
      "I wanted a simpler way to manage Facebook content. Switching between Pages made it hard to tell which drafts were approved and which posts Meta had actually scheduled."
    ]
  },
  "solution": {
    "paragraphs": [
      "I built a separate workspace for each Page using Python and the Meta Graph API. Each workspace has its own media, calendar and approval history. New Pages start paused so I can test changes before enabling publishing."
    ]
  },
  "keyFeatures": [
    "Separate drafts and media for each Facebook Page",
    "Human approval before scheduling",
    "Dry runs to check a post without publishing it"
  ],
  "techStack": [
    "Python",
    "React",
    "Meta Graph API"
  ],
  "links": {
    "live": "./facebook-bot.html",
    "label": "Explore the workflow",
    "github": ""
  }
},
{
  "title": "KisanSaathi",
  "domainCategory": "dev",
  "projectType": "university projects",
  "category": "university projects",
  "img": "./assets/images/icon-app.svg",
  "media": [
    "./assets/images/icon-app.svg"
  ],
  "featured": true,
  "badge": "University project",
  "role": "Mobile project contributor",
  "timeline": "Prototype",
  "description": "A Flutter farming prototype with field records, leaf scans and a farm supply catalog.",
  "challenge": {
    "paragraphs": [
      "Farmers need to keep field records and review crop concerns from a phone."
    ]
  },
  "solution": {
    "paragraphs": [
      "The Android coursework prototype brings field records and a scan workflow together. The store uses Firebase and sample listings. Scan results are experimental."
    ]
  },
  "keyFeatures": [
    "Field and expense records",
    "Leaf image screening",
    "Prototype store and order history"
  ],
  "techStack": [
    "Flutter",
    "Firebase",
    "Android"
  ],
  "links": {
    "live": "",
    "github": ""
  }
},
  {
    title: 'USTEC Algorithmic Trading Ecosystem',
    domainCategory: 'dev',
    projectType: 'personal projects',
    category: 'personal projects',
    img: './assets/images/project-4.png',
    media: [
      './assets/images/project-4.png'
    ],
    featured: false,
    badge: 'Flagship Case Study',
    role: 'Full Stack & Algo Engineer',
    timeline: '8+ Months',
    description: 'Real-Time Automated Trading & Live Analytics Engine for Nasdaq 100 (USTEC)',
    challenge: { paragraphs: ['How can a trader inspect rule-based signals and monitor the state of a Python trading process?'] },
    solution: { paragraphs: ['A Python service connects to MetaTrader 5 and sends status updates to a React dashboard. The dashboard presents signals and risk settings for review.'] },
    keyFeatures: ['Live monitoring dashboard', 'Configurable trading rules', 'Backtesting workflow'],
    techStack: ['Python', 'React', 'MQL5 / .NET', 'WebSockets', 'Pandas'],
    links: { live: '', github: 'https://github.com/ms835857/USTEC-Bot-Multithread-Architecture' }
  },
  {
    title: 'GOLD Algorithmic Execution Engine',
    domainCategory: 'dev',
    projectType: 'personal projects',
    category: 'personal projects',
    img: './assets/images/project-3.jpg',
    media: [
      './assets/images/project-3.jpg'
    ],
    badge: 'Ongoing',
    role: 'Algorithm Engineer',
    timeline: '6+ Months',
    description: 'Automated Quantitative Execution System for XAUUSD (Gold) with dynamic risk controls',
    challenge: { paragraphs: ['How can a trader apply the same position sizing rules across changing market conditions?'] },
    solution: { paragraphs: ['A Python prototype uses price data from MetaTrader 5 to calculate position sizes and update stop levels.'] },
    keyFeatures: ['Breakout monitoring', 'Volatility-based stop levels', 'MetaTrader integration'],
    techStack: ['Python', 'MetaTrader 5 API', 'Pandas', 'NumPy'],
    links: { live: '', github: '' }
  },
  {
    title: 'Anime & Cinema Streaming Dashboard',
    domainCategory: 'dev',
    projectType: 'university projects',
    category: 'university projects',
    img: './assets/images/animethumbnail.png',
    media: [
      './assets/images/animeverse1.png',
      './assets/images/animeverse2.png'
    ],
    role: 'Frontend Developer',
    timeline: '2 Months',
    description: 'High-Throughput Media SPA & Watchlist Manager with live TMDB integration',
    problemGoal: 'Legacy multi-page media sites frustrate users with constant page reloads and clunky interfaces.',
    whatIBuilt: 'Migrated static PHP server infrastructure into a responsive, high-speed Single-Page Application (SPA) with Firebase watchlist sync.',
    challenge: {
      paragraphs: [
        'Why It Matters: Transforming server-side page reloads into an instant client-side SPA improves user retention and session length.'
      ]
    },
    solution: {
      paragraphs: [
        'The Solution Engineered: Built a glassmorphic dashboard consuming live TMDB API metadata for real-time trending titles and Firebase cross-device watchlist sync.'
      ]
    },
    keyFeatures: [
      '🎬 Live TMDB Metadata Integration: Real-time search, movie trailers, and cast breakdowns',
      '🔥 Firebase Watchlist Sync: User account watchlists synced seamlessly across devices',
      '✨ Glassmorphic UI/UX: Modern dark aesthetic with smooth category transitions'
    ],
    techStack: ['React', 'Firebase', 'TMDB REST API', 'Tailwind CSS'],
    links: { live: 'https://ms835857.github.io/streaming-site/', github: 'https://github.com/ms835857/streaming-site' }
  }
];
