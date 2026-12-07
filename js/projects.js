/* =====================================================================
   PROJECT LIST: the one place that says which projects are in the portfolio.

   The home page builds its "Selected Work" cards and its "Short projects"
   strip from this list, and every case study builds its
   "Previous / Next case study" links from it, in this order.

   To add a project: add an entry below (copy an existing one).
   To hide a project: delete its entry, or put // in front of each line.
   To reorder: move entries up or down.

   Fields
     slug     folder name under /casestudy/  (e.g. "tesco" -> /casestudy/tesco/)
     kind     "featured" = big card in Selected Work
              "short"    = small card in the Short projects strip
     title    project name
     summary  one line shown on the card and on the next/previous link
     meta     small labels under the summary (featured only)
     live     optional green badge text, e.g. "5 live screens" (featured only)
     aside    optional italic note on the card (featured only)
     tile     card image (featured only)
     alt      description of the card image (featured only)
     size     card width: "lg" or "md" (half width) or "full" (featured only)
     logo     small logo (short only)
     tag      e.g. "POC" or "Concept" (short only)
     year     e.g. "2018" (short only)
   ===================================================================== */
window.PORTFOLIO_PROJECTS = [
  {
    slug: 'fis', kind: 'featured', size: 'lg',
    title: 'FIS Developer Experience',
    summary: 'Merging two developer portals, and a dozen products, into one platform',
    meta: ['Client work', '2019—2023', 'Lead designer'],
    live: '5 live screens',
    aside: 'The project I spent longest on, and learned the most from.',
    tile: '/uploads/tile-fis-devex.png',
    alt: 'DevEx — redesign of legacy developer portals for Worldpay + FIS'
  },
  {
    slug: 'health', kind: 'featured', size: 'md',
    title: 'CardioNexion',
    summary: 'A 2017 cardiac-monitoring product, reimagined for how patients actually live',
    meta: ['Concept study', 'Healthcare', 'Self-directed'],
    aside: "I worked on the 2017 original. This is what I'd do with it now.",
    tile: '/uploads/tile-health.png',
    alt: "Cardionexion — reimagining @-HEALTH's cardiac-monitoring app"
  },
  {
    slug: 'ar', kind: 'featured', size: 'full',
    title: 'AR Field Service Assistant',
    summary: 'A web CMS and Android AR app that show telecom technicians exactly which port to connect',
    meta: ['Client work', 'Ericsson', 'Visual designer'],
    live: '7 screen journeys',
    aside: 'Designing for rooftops, bad light and no signal.',
    tile: '/uploads/tile-ar.png',
    alt: 'AR Field Service Assistant — technician using the AR app on a telecom cabinet'
  },
  {
    slug: 'nbad', kind: 'featured', size: 'full',
    title: 'NBAD Internet Banking',
    summary: 'Retail internet banking for the National Bank of Abu Dhabi, across desktop, tablet and mobile',
    meta: ['Client work', 'Backbase', '2015', 'UX/UI & visual design'],
    aside: 'A historical project — no longer live.',
    tile: '/uploads/tile-nbad.png',
    alt: 'NBAD internet banking on desktop, tablet and mobile'
  },
  {
    slug: 'tesco', kind: 'short',
    title: 'Tesco Pay', tag: 'Concept', year: '2018',
    summary: 'A concept for paying in-store straight from your bank account',
    logo: '/uploads/logo-tesco.png'
  },
  {
    slug: 'botw', kind: 'short',
    title: 'Bank of the West — iPad onboarding', tag: 'POC', year: '2026',
    summary: 'Branch onboarding and service, in one ten-minute conversation',
    logo: '/uploads/logo-botw.png'
  },
  {
    slug: 'rbc', kind: 'short',
    title: 'RBC Express Mobile', tag: 'POC', year: '2016',
    summary: 'Rebuilding corporate banking around the treasurer’s day',
    logo: '/uploads/logo-rbc.webp'
  }
];
