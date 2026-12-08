// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
    name: 'David Vadimon',
    role: 'Software engineering student at Sorbonne University, France',
    tagline: 'Here are some of my projects done so far.',
    description:
        'Projects built by me while studying software engineering at Sorbonne University — web applications, algorithms and simulations.',
    status: 'Currently studying software engineering · Sorbonne University, France',
    social: [
        { label: 'GitHub', href: 'https://github.com/00David' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/david-vadimon' },
    ],
    locale: 'en',
} as const;

// Projects are named by id: the Markdown filename without `.md`, e.g.
// src/content/project/ppr.md -> "ppr" (also its URL, /project/ppr).

// Every project, in the order used by all listings (projects page, tag and
// year pages, About). Each published project must appear here once; the build
// fails otherwise. Drafts may be left out.
export const PROJECT_ORDER = [
    'book-search-engine',
    'home-energy-management',
    'ppr',
    'mobile-meta-application',
    'issue',
    'lipid-droplets-characterization',
    'publish-subscribe',
    'xenon-2-megablast',
    'welzl-algorithm',
    'adaptive-huffman-coding',
    'web-application-containerization',
    'organiz-asso',
    'electoral-simulation-modeling',
    'epidemic-spread-simulation',
    'morse-french-translator',
] as const;

// Projects shown on the homepage, in this order.
export const FEATURED_PROJECTS = [
    'book-search-engine',
    'home-energy-management',
    'ppr',
    'issue',
    'lipid-droplets-characterization',
    'publish-subscribe',
] as const;

export const NAV_LINKS = [
    { label: 'Projects', href: '/project' },
    { label: 'About', href: '/about' },
] as const;

// Categories shown line by line on the About page, in this order. Tags are
// matched by exact name against the projects' `tags`; any tag missing here
// lands in "Other". Order inside a list does not matter: tags are sorted
// alphabetically when displayed.
export const TAG_CATEGORIES = [
    {
        label: 'Languages',
        tags: ['Dart', 'Go', 'Haskell', 'Java', 'JavaScript', 'Python', 'TypeScript'],
    },
    {
        label: 'Frameworks',
        tags: ['Django', 'Express', 'Flask', 'Flutter', 'SciJava', 'Spring Boot', 'Tailwind CSS'],
    },
    {
        label: 'Libraries',
        tags: [
            'CustomTkinter',
            'Gloss',
            'Java RMI',
            'Javassist',
            'Matplotlib',
            'NetworkX',
            'NumPy',
            'pandas',
            'React',
            'SciPy',
            'Swing',
            'Tkinter',
        ],
    },
    { label: 'Databases', tags: ['MongoDB', 'PostgreSQL', 'SQLite'] },
    { label: 'DevOps & Tooling', tags: ['Docker', 'Docker Compose', 'GitHub Actions', 'Maven'] },
    { label: 'Testing', tags: ['hspec', 'JUnit', 'pytest', 'QuickCheck'] },
    {
        label: 'Other',
        tags: ['Firebase', 'Kafka', 'MCP', 'Node.js', 'Raspberry Pi', 'Render', 'Strapi'],
    },
] as const;
