export const SITE_INFO = {
  brand: 'GS Web IT',
  displayEmail: 'hello@gswebit.com',
  routeEmail: 'gswebit23@gmail.com',
  phones: ['+91 70429 90297', '+91 88825 11942'],
  location: 'New Delhi, India',
  instagram: 'https://www.instagram.com/gswebit/?hl=en',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Templates', to: '/templates' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
  { label: 'About', to: '/about' },
]

export const LEGAL_LINKS = [
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Refund Policy', to: '/refund' },
  { label: 'Privacy Policy', to: '/privacy' },
]

export const SERVICES = [
  {
    id: 'web-development',
    title: 'Website Development',
    short: 'Custom, ultra-fast websites and full-stack web apps engineered to load cleanly and scale with your business.',
    description:
      'From clean semantic marketing sites to full-stack React and Node platforms, every line of code is crafted for speed, security, SEO clarity, and effortless maintainability across every device.',
    features: [
      'Sub-1.5s performance optimization',
      'Responsive across desktop, tablet & mobile',
      'Clean scalable architecture & APIs',
      'Technical SEO & accessibility built in',
    ],
    tag: 'Core Expertise',
    image: '/assets/img/service-web-dev.webp',
    featured: true,
  },
  {
    id: 'web-design',
    title: 'UI / UX & Web Design',
    short: 'Minimal, high-converting interfaces inspired by timeless product design and tailored to your brand.',
    description:
      'Clear typography, balanced spacing, and thoughtful motion that guide visitors naturally from first impression to booked inquiry—without visual clutter.',
    features: [
      'Bespoke design systems & wireframes',
      'Mobile-first responsive layouts',
      'Smooth micro-interactions & motion',
    ],
    tag: 'Design',
    image: '/assets/img/service-web-design.webp',
  },
  {
    id: 'wordpress',
    title: 'WordPress & CMS',
    short: 'Lightweight custom themes and WooCommerce builds with zero bloated page-builder drag.',
    description:
      'Easy-to-edit content workflows built cleanly so your team can update pages, publish articles, and manage products confidently.',
    features: [
      'Custom block-ready WordPress themes',
      'WooCommerce checkout optimization',
      'Plugin hygiene & security hardening',
    ],
    tag: 'CMS',
    image: '/assets/img/service-wordpress.webp',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & SEO',
    short: 'Search visibility, analytics, and conversion funnels built to turn qualified traffic into inquiries.',
    description:
      'We pair structured on-page SEO with clean analytics and campaign landing pages so every click works harder for your pipeline.',
    features: [
      'On-page SEO & schema markup',
      'Analytics & conversion tracking',
      'Campaign landing page optimization',
    ],
    tag: 'Growth',
    image: '/assets/img/service-marketing.webp',
  },
  {
    id: 'support',
    title: 'Support & Maintenance',
    short: 'Ongoing care, speed tuning, backups, and security updates long after launch day.',
    description:
      'Reliable post-launch partnership covering updates, bug fixes, uptime checks, and iterative improvements as your brand grows.',
    features: [
      'Routine updates & backups',
      'Security monitoring & hardening',
      'Continuous UX refinements',
    ],
    tag: 'Ongoing Care',
    image: '/assets/img/hero-home.webp',
  },
]

export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    subtitle: 'Essentials to launch your first website.',
    badge: null,
    highlight: false,
    ctaLabel: 'Choose plan',
    note: 'Winter Sale offer. One-time project pricing with transparent scope.',
    defaultOption: 'design-dev',
    options: [
      {
        id: 'design',
        label: 'Web Design',
        sublabel: 'Design Only',
        discount: '20% off',
        prices: {
          INR: { original: '₹10,000', sale: '₹8,000' },
          USD: { original: '$120', sale: '$95' },
          EUR: { original: '€110', sale: '€89' },
        },
        specsHeading: 'Included in Design:',
        specs: [
          'Clean UI/UX design tailored to your brand',
          'Desktop & mobile responsive layouts',
          'Fixed designs / template or limited design',
          'Typography, color & glassmorphism tokens',
          'Basic SEO structure',
          '10 days free support after handoff',
        ],
      },
      {
        id: 'design-dev',
        label: 'Web Design + Dev',
        sublabel: 'Design & Development',
        discount: '20% off',
        prices: {
          INR: { original: '₹15,000', sale: '₹12,000' },
          USD: { original: '$180', sale: '$145' },
          EUR: { original: '€165', sale: '€135' },
        },
        specsHeading: 'Included in Design + Dev:',
        specs: [
          'Web design + front-end development',
          'Single-page responsive website',
          'Basic SEO setup',
          'Shared hosting setup guidance',
          'Best for small startups & portfolios',
          '10 days free support after launch',
        ],
      },
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    subtitle: 'Design, build, and grow. All in one package.',
    badge: 'Recommended',
    highlight: true,
    ctaLabel: 'Choose plan',
    note: 'Winter Sale offer. Best value for growing brands & startups.',
    defaultOption: 'design-dev',
    options: [
      {
        id: 'design',
        label: 'Web Design',
        sublabel: 'Design Only',
        discount: '20% off',
        prices: {
          INR: { original: '₹25,000', sale: '₹20,000' },
          USD: { original: '$300', sale: '$240' },
          EUR: { original: '€275', sale: '€220' },
        },
        specsHeading: 'Included in Design:',
        specs: [
          '5 to 8 pages complete UI/UX design',
          'Customizable design system & prototypes',
          'Mobile-first responsive layouts',
          'Advanced design hierarchy & micro-interactions',
          'Developer-ready handoff files',
          '30 days design support',
        ],
      },
      {
        id: 'design-dev',
        label: 'Web Design + Dev',
        sublabel: 'Design & Development',
        discount: '17% off',
        prices: {
          INR: { original: '₹30,000', sale: '₹25,000' },
          USD: { original: '$360', sale: '$300' },
          EUR: { original: '€330', sale: '€275' },
        },
        specsHeading: 'Included in Design + Dev:',
        specs: [
          'Advanced SEO',
          '5 to 8 pages website',
          'Customizable design for templates',
          'WhatsApp redirection integration',
          'Best for growing agencies & B2B startups',
          '30 days support',
        ],
      },
    ],
  },
  {
    id: 'custom',
    name: 'Custom',
    subtitle: 'For established businesses or custom web apps.',
    badge: 'Tailored',
    highlight: false,
    prices: {
      INR: 'Custom',
      USD: 'Custom',
      EUR: 'Custom',
    },
    priceNote: 'Scope-based quote',
    ctaLabel: 'Request Custom Quote',
    note: 'Tailored timeline & architecture. Free discovery consultation.',
    specsHeading: 'Included in Custom:',
    specs: [
      'Full custom design',
      'CMS & CRM integration',
      'Payment gateway & API integrations',
      'Advanced SEO',
      'E-commerce websites & custom builds',
      'Custom support time / duration',
    ],
  },
]

export const TEMPLATES = [
  {
    id: 'harbor',
    name: 'Harbor Bakehouse',
    category: 'Local & Bakery',
    summary:
      'Warm neighbourhood bakery, café, salon, or clinic template with live open/closed status, menu groups, photo rail, reviews, and booking form.',
    highlights: ['Menu & pricing sections', 'Horizontal gallery rail', 'Opening hours & contact form'],
    accent: 'from-blue-600 to-orange-300',
    previewUrl: '/templates/harbor/index.html',
    image: '/templates/harbor/assets/sourdough-wheat.jpg',
    palette: ['#eef2f8', '#0e1b3d', '#2a4bff'],
    badge: 'PHP + Static',
  },
  {
    id: 'nova',
    name: 'Studio Nova',
    category: 'Business & Studio',
    summary:
      'Crisp creative studio and agency template featuring services, team & workspace gallery, testimonials, pricing plans, FAQ accordion, and enquiry form.',
    highlights: ['Light & dark mode config', 'Pricing & FAQ sections', 'Single-file editable config'],
    accent: 'from-orange-500 to-zinc-900',
    previewUrl: '/templates/nova/index.html',
    image: '/templates/nova/assets/studio-floor.jpg',
    palette: ['#fbfaf7', '#16181d', '#ff5a36'],
    badge: 'PHP + Static',
  },
  {
    id: 'pulse',
    name: 'Mira Vale (Pulse)',
    category: 'Creator & Media',
    summary:
      'Bold dark-mode creator and influencer site with rotating roles, marquee band, bento content grid, audience stats, media kit rates, and collab form.',
    highlights: ['Bento content showcase', 'Audience stats & media kit', 'Brand logos & collab enquiry'],
    accent: 'from-violet-600 to-lime-400',
    previewUrl: '/templates/pulse/index.html',
    image: '/templates/pulse/assets/boardroom-view.jpg',
    palette: ['#0b0b12', '#f4f3ff', '#7c5cff'],
    badge: 'PHP + Static',
  },
  {
    id: 'anaheez-v1',
    name: 'Anaheez Patel — Editorial v1',
    category: 'Editorial & Luxury',
    summary:
      'Refined ivory-and-burgundy personal brand concept tailored for luxury, branding, culture, and thought-leadership storytelling with serif typography.',
    highlights: ['Editorial serif layout', 'Portrait arch framing', 'Smooth ticker marquee'],
    accent: 'from-[#7a1f2b] to-[#a98a4f]',
    previewUrl: '/templates/anaheez-patel-v1.html',
    image: null,
    palette: ['#f6f1ea', '#141210', '#7a1f2b'],
    mockup: { label: 'Editorial', title: 'Anaheez Patel', sub: 'Luxury · Branding · Culture' },
    badge: 'HTML',
  },
  {
    id: 'anaheez-v2',
    name: 'Anaheez Patel — Bento v2',
    category: 'Editorial & Luxury',
    summary:
      'Modern deep-emerald sidebar paired with a structured coral-and-cream bento grid for personal brands, consultants, and creative directors.',
    highlights: ['Sticky emerald sidebar', '12-column bento grid', 'Responsive luxury palette'],
    accent: 'from-[#0e2b25] to-[#e0714f]',
    previewUrl: '/templates/anaheez-patel-v2.html',
    image: null,
    palette: ['#0e2b25', '#f7f4ee', '#e0714f'],
    mockup: { label: 'Bento', title: 'Anaheez v2', sub: 'Sidebar · Grid · Modern' },
    badge: 'HTML',
  },
  {
    id: 'naresh-kumar',
    name: 'Naresh Kumar — Online Coach',
    category: 'Fitness & Wellness',
    summary:
      'High-impact fitness coach website built with bold display typography, program blocks, transformation showcase, multi-step onboarding form, and dark mode.',
    highlights: ['Multi-step coaching form', 'Auto dark mode support', 'Stats & program showcase'],
    accent: 'from-[#F28C1B] to-[#0F3D2E]',
    previewUrl: '/templates/naresh-kumar-coach.html',
    image: null,
    palette: ['#F28C1B', '#12141A', '#0F3D2E'],
    mockup: { label: 'Coaching', title: 'MR. INDIA 2019', sub: 'Programs · Multi-step Form' },
    badge: 'HTML',
  },
  {
    id: 'richa-kumar',
    name: 'Richa Kumar — Yoga Platform',
    category: 'Fitness & Wellness',
    summary:
      'Serene clay-and-sage yoga and wellness platform with interactive breathing hero orb, tabbed batch schedules, live seat indicators, and booking experience.',
    highlights: ['Interactive breathing orb', 'Tabbed batch schedule', 'Animated scroll reveals'],
    accent: 'from-[#4b6b55] to-[#d9694a]',
    previewUrl: '/templates/richa-kumar-yoga.html',
    image: null,
    palette: ['#f7f1e6', '#1f3a2e', '#d9694a'],
    mockup: { label: 'Wellness', title: 'Power Yoga', sub: 'Batches · Pre/Postnatal' },
    badge: 'HTML',
  },
]
