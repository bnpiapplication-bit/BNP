const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..', '..');
const backendDir = path.resolve(__dirname, '..');
const dataDir = path.join(backendDir, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const rawProjects = JSON.parse(fs.readFileSync(path.join(dataDir, 'projects_from_html.json'), 'utf8'));
const sliders = JSON.parse(fs.readFileSync(path.join(dataDir, 'slider_images.json'), 'utf8'));

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

const normalizedSliders = {};
for (const [key, val] of Object.entries(sliders)) {
  const normKey = key.toLowerCase().replace(/[^a-z0-9]/g, '');
  normalizedSliders[normKey] = val.images || [];
}

const projects = rawProjects.map((p, idx) => {
  const name = p.name ? p.name.trim() : 'Project ' + (idx + 1);
  const location = p.location ? p.location.trim() : 'India';
  const scope = p.scope ? p.scope.trim() : 'Turnkey Civil and Interior Contracting';
  const imagePath = p.image || ('assets/images/portfolio/project_' + (idx + 1) + '.jpg');
  
  let sector = 'Luxury Hospitality';
  const lowerName = name.toLowerCase();
  
  if (lowerName.includes('hdfc') || lowerName.includes('bank') || lowerName.includes('citi') || lowerName.includes('deutsche') || lowerName.includes('motilal') || lowerName.includes('pwc')) {
    sector = 'BFSI & Banking';
  } else if (lowerName.includes('headquarters') || lowerName.includes('office') || lowerName.includes('bkc') || lowerName.includes('corporate') || lowerName.includes('piramal')) {
    sector = 'Corporate Headquarters';
  } else if (lowerName.includes('shoppers stop') || lowerName.includes('mall') || lowerName.includes('retail')) {
    sector = 'Commercial Retail';
  } else if (lowerName.includes('accent') || lowerName.includes('club') || lowerName.includes('district 150') || lowerName.includes('quorum') || lowerName.includes('restaurant')) {
    sector = 'Fine Dining & Clubs';
  } else if (lowerName.includes('villa') || lowerName.includes('residence') || lowerName.includes('bungalow')) {
    sector = 'High-End Residential';
  } else if (lowerName.includes('palace') || lowerName.includes('heritage') || lowerName.includes('ayodhya') || lowerName.includes('gorbandh') || lowerName.includes('kutir')) {
    sector = 'Palaces & Heritage';
  } else {
    sector = 'Luxury Hospitality';
  }

  let client = 'IHCL / Taj Hotels';
  if (lowerName.includes('marriott') || lowerName.includes('courtyard') || lowerName.includes('fairfield') || lowerName.includes('sheraton')) {
    client = 'Marriott International';
  } else if (lowerName.includes('hyatt')) {
    client = 'Hyatt Hotels & Resorts';
  } else if (lowerName.includes('radisson')) {
    client = 'Radisson Hotel Group';
  } else if (lowerName.includes('novotel')) {
    client = 'Accor Hotels';
  } else if (lowerName.includes('vivanta')) {
    client = 'IHCL / Vivanta';
  } else if (lowerName.includes('hdfc')) {
    client = 'HDFC Bank Ltd.';
  } else if (lowerName.includes('shoppers stop')) {
    client = 'Shoppers Stop Ltd.';
  } else if (lowerName.includes('piramal')) {
    client = 'Piramal Realty';
  }

  const normName = (name + ' ' + location).toLowerCase().replace(/[^a-z0-9]/g, '');
  let galleryPaths = [];
  for (const [sKey, imgList] of Object.entries(normalizedSliders)) {
    if (normName.includes(sKey) || sKey.includes(name.toLowerCase().replace(/[^a-z0-9]/g, ''))) {
      galleryPaths = imgList;
      break;
    }
  }

  const baseSlug = slugify(name);
  const slug = baseSlug + '-' + (idx + 1);

  return {
    name,
    slug,
    sector,
    location,
    scope,
    client,
    year: '2022 - 2024',
    shortDescription: `Exquisite turnkey civil and interior execution for ${name} in ${location}, covering ${scope}.`,
    fullDescription: `<p>BNP Interiors delivered complete turnkey civil and high-end interior general contracting for <strong>${name}</strong> located at ${location}.</p><p>Scope of work spanned ${scope}, crafted to perfection utilizing state-of-the-art German CNC machinery, in-house ERP tracking, and master artisans.</p>`,
    imagePath,
    galleryPaths: galleryPaths.length > 0 ? galleryPaths : [imagePath],
    isFeatured: idx < 8,
    featuredOrder: idx + 1,
    status: 'Completed'
  };
});

const siteSetting = {
  companyName: 'BNP Interiors',
  tagline: 'Luxury Civil & Interior Contracting',
  metaTitle: "BNP Interiors | India's Leading Civil & Interior General Contractor",
  metaDescription: "BNP Interiors is India's premier turnkey civil and luxury interior general contracting firm, with over 700+ landmark projects across hospitality, banking, corporate, and heritage sectors.",
  headOfficeAddress: 'BNP House, Opp. Cine Planet, Sion-Trombay Road, Chembur, Mumbai - 400 071, Maharashtra, India',
  plantAddress: 'Plot No. C-112, TTC Industrial Area, Pawane, Navi Mumbai - 400 705, Maharashtra, India',
  craftVillageAddress: 'Craft Village Campus, National Highway 11, Bikaner, Rajasthan, India',
  primaryPhone: '+91 22 2521 1100',
  secondaryPhone: '+91 22 2521 1101',
  primaryEmail: 'info@bnpinteriors.com',
  tendersEmail: 'tenders@bnpinteriors.com',
  careersEmail: 'careers@bnpinteriors.com',
  workingHours: 'Mon - Sat: 9:30 AM - 6:30 PM',
  socialInstagram: 'https://instagram.com/bnpinteriors',
  socialLinkedIn: 'https://linkedin.com/company/bnp-interiors',
  socialFacebook: 'https://facebook.com/bnpinteriors',
  socialYouTube: 'https://youtube.com/@bnpinteriors',
  copyrightText: '© 2026 BNP Interiors Pvt. Ltd. All Rights Reserved.'
};

const heroSlides = [
  {
    kicker: 'SHAPING ICONIC DESTINATIONS',
    headline: 'Uncompromising Craftsmanship in Luxury Civil & Interior Contracting',
    subheadline: "Partner of choice for India's finest luxury hotels, corporate headquarters, and bespoke architectural spaces.",
    primaryButtonText: 'Explore Portfolio',
    primaryButtonLink: 'projects.html',
    secondaryButtonText: 'Our Capabilities',
    secondaryButtonLink: 'services.html',
    imagePath: 'assets/images/portfolio/project_20.jpg',
    order: 1,
    isActive: true
  },
  {
    kicker: '700+ LANDMARK PROJECTS DELIVERED',
    headline: 'Precision Engineering Driven by In-House German Manufacturing',
    subheadline: 'Over 50,000 sq. ft. high-precision facility in Navi Mumbai combined with a 27-acre Craft Village for bespoke architectural joinery.',
    primaryButtonText: 'View Factory Specs',
    primaryButtonLink: 'services.html#manufacturing',
    secondaryButtonText: 'Meet Founder',
    secondaryButtonLink: 'founder.html',
    imagePath: 'assets/images/portfolio/project_22.jpg',
    order: 2,
    isActive: true
  },
  {
    kicker: 'HERITAGE OF TRUST SINCE 2006',
    headline: 'Turnkey General Contracting with End-to-End ERP Precision',
    subheadline: 'From 3D BIM coordination to site civil handover, we build luxury spaces that endure across generations.',
    primaryButtonText: 'Initiate Tender',
    primaryButtonLink: 'contact.html',
    secondaryButtonText: 'About BNP',
    secondaryButtonLink: 'about.html',
    imagePath: 'assets/images/portfolio/project_26.jpg',
    order: 3,
    isActive: true
  }
];

const services = [
  {
    title: 'Hospitality Interiors',
    slug: 'hospitality-interiors',
    tagline: '5-Star Luxury Hotels, Resorts, Spas & Fine Dining',
    shortDescription: 'Complete turnkey delivery for luxury hotels, resorts and fine dining spaces - guest rooms, public lobbies, grand ballrooms, and specialty restaurants.',
    fullDescription: '<p>BNP Interiors is the trusted partner for premier global hospitality brands including Taj, Oberoi, Marriott, Hyatt, Radisson, Accor and IHG.</p>',
    keyDeliverables: ['Presidential & Deluxe Suites', 'All-Day Dining & Specialty Restaurants', 'Acoustic Ballrooms & Banquet Halls', 'Luxury Spas & Wellness Centres'],
    iconName: 'hotel',
    imagePath: 'assets/images/portfolio/project_20.jpg',
    order: 1,
    isFeatured: true
  },
  {
    title: 'Commercial & Corporate Interiors',
    slug: 'commercial-corporate-interiors',
    tagline: 'Head Offices, Large Banking Floors & Tech Workspaces',
    shortDescription: 'Head offices, high-security banking floors, and large-format workplace fit-outs for leading BFSI, tech, and multinational corporations.',
    fullDescription: '<p>Delivering high-performance workplaces for marquee institutions such as HDFC Bank, Citibank, BNP Paribas, Deutsche Bank, PwC, and Motilal Oswal.</p>',
    keyDeliverables: ['Executive Boardrooms & Video Conferencing', 'Trading Floors & High-Security Banking Halls', 'Agile Collaboration Hubs & Cafeterias', 'Integrated Acoustic & Access Solutions'],
    iconName: 'briefcase',
    imagePath: 'assets/images/portfolio/district_150_hyderabad/1_1.jpg',
    order: 2,
    isFeatured: true
  },
  {
    title: 'General Contracting & Civil Works',
    slug: 'general-contracting-civil-works',
    tagline: 'Single-Point Accountability for Civil, MEP & Finishes',
    shortDescription: 'End-to-end turnkey general contracting and site execution managed seamlessly through our proprietary ERP system from tendering to final handover.',
    fullDescription: '<p>Comprehensive execution covering civil modifications, structural reinforcements, MEP integration, drywalling, waterproofing, and high-spec architectural finishes.</p>',
    keyDeliverables: ['Site Civil & Structural Works', 'Integrated MEP Engineering', 'Statutory Approvals & Compliance', 'Zero-Punchlist Handover Protocol'],
    iconName: 'tools',
    imagePath: 'assets/images/portfolio/project_23.jpg',
    order: 3,
    isFeatured: true
  },
  {
    title: 'Bespoke Furniture Manufacturing',
    slug: 'bespoke-furniture-manufacturing',
    tagline: 'Navi Mumbai Plant with German Homag CNC & Cefla Finishing',
    shortDescription: 'A 50,000+ sq. ft. factory in Navi Mumbai producing precision factory-finished loose and fixed furniture, architectural panelling, and custom metalwork.',
    fullDescription: '<p>Equipped with 5-axis German CNC machining centres, automated Cefla robotic spray lines, and vacuum membrane presses for flawless finishes and rapid site assembly.</p>',
    keyDeliverables: ['Architectural Wall Panelling & Boiserie', 'Factory-Finished Casegoods & Wardrobes', 'Bespoke Metal & Glass Accents', 'Dry Mockup Pre-Assembly in Factory'],
    iconName: 'hammer',
    imagePath: 'assets/images/portfolio/courtyard_by_marriot_ranchi_jharkhand/COURTYARD_1_1.jpg',
    order: 4,
    isFeatured: true
  },
  {
    title: 'High-End Residential Interiors',
    slug: 'high-end-residential-interiors',
    tagline: 'Exclusive Private Palaces, Villas & Luxury Penthouses',
    shortDescription: 'Bespoke residences executed with the same exacting standards, luxury materials, and artisanal joinery found in our five-star palatial hotel projects.',
    fullDescription: '<p>Curating deeply personalized luxury living spaces with imported Italian marbles, rare veneer marquetry, bespoke lighting, and automated smart living systems.</p>',
    keyDeliverables: ['Master Suites & Private Lounges', 'Designer Walk-In Wardrobes', 'Custom Home Theatres & Wine Cellars', 'Outdoor Landscape & Deck Joinery'],
    iconName: 'home',
    imagePath: 'assets/images/portfolio/project_26.jpg',
    order: 5,
    isFeatured: true
  },
  {
    title: '2D/3D Design Coordination & BIM',
    slug: '2d-3d-design-coordination-bim',
    tagline: 'Digital Twin Modelling, Clash Detection & ERP Linking',
    shortDescription: 'BIM-based digital models, 2D shop drawings, and photorealistic 3D visualisations that eliminate site conflicts and ensure budget certainty.',
    fullDescription: '<p>Advanced Building Information Modelling (BIM) coordinates MEP services with architectural joinery to identify and resolve clashes prior to site work.</p>',
    keyDeliverables: ['LOD 300/400 Fabrication BIM Models', 'Inter-Disciplinary Clash Detection', 'ERP Material Quantity Take-offs', 'Photorealistic Pre-Construction Renders'],
    iconName: 'layers',
    imagePath: 'assets/images/portfolio/project_21.jpg',
    order: 6,
    isFeatured: true
  }
];

const metricsCounter = {
  yearsExperience: '20+',
  yearsLabel: 'Years of Industry Leadership',
  projectsCompleted: '700+',
  projectsLabel: 'Projects Completed Nationwide',
  areaDelivered: '2.5M+',
  areaLabel: 'Sq. Ft. Luxury Spaces Handed Over',
  craftsmenWorkforce: '1,200+',
  craftsmenLabel: 'Master Artisans & Specialized Engineers',
  clientRetentionRate: '98%',
  clientRetentionLabel: 'Client Retention & Repeat Business',
  panIndiaPresence: '18+',
  panIndiaLabel: 'States with Active Project Footprint'
};

const manufacturingFacility = {
  facilityTitle: 'Navi Mumbai High-Precision Manufacturing Facility',
  tagline: 'German Automation Meets Master Architectural Joinery',
  coveredArea: '50,000+ Sq. Ft. Controlled Floor',
  craftVillageCampus: '27-Acre Artisan Craft Village Campus (Rajasthan)',
  workforceCapacity: '350+ Resident Craftsmen & Machine Operators',
  description: 'Our state-of-the-art facility in TTC Industrial Area, Navi Mumbai, houses advanced German and Italian machinery, ensuring factory-controlled precision, rapid turnaround, and zero on-site disruption.',
  keyMachinery: [
    'Homag 5-Axis CNC Routers & Beam Saws (Germany)',
    'Cefla Automated Robotic Spray Line & UV Drying (Italy)',
    'SCM Automated Edge Banding with PUR Waterproof Glue (Italy)',
    'Hydraulic Multi-Daylight Hot Presses for Exotic Veneers'
  ],
  qualityStandards: [
    'ISO 9001:2015 Quality Management Certified',
    'E1 / E0 Low Formaldehyde Eco-Friendly Substrates',
    'In-House ERP Component Barcoding & Traceability',
    '100% Pre-Delivery Dry Mockup Assembly'
  ],
  imagePaths: [
    'assets/images/portfolio/project_20.jpg',
    'assets/images/portfolio/project_22.jpg',
    'assets/images/portfolio/project_24.jpg'
  ]
};

const founderProfile = {
  fullName: 'Punamchand D. Kularia',
  designation: 'Founder & Managing Director',
  kicker: 'THE VISIONARY OF FORM & FINISH',
  quote: "Excellence in civil and interior contracting is not merely about meeting specifications; it is about honoring the sanctity of the architect's design and delivering enduring craftsmanship.",
  biographyExcerpt: "From a carpenter's son in Bikaner, Rajasthan to the Founder of India's most trusted interior contracting powerhouse - Punam Kularia's story is one of craft, grit, and 700+ landmark projects delivered across India with absolute precision.",
  biographyFull: "<p>Founded in 2006 by Mr. Punamchand Kularia, BNP Interiors began its remarkable journey with a landmark ₹9 crore contract from Shoppers Stop. What started with intense dedication has evolved into one of India's premier civil and interior contracting powerhouses.</p><p>With a foundation deeply rooted in traditional Rajasthani craftsmanship, Punam Kularia combined age-old artisanal joinery with European automation and cutting-edge ERP project governance.</p>",
  sohCoverTitle: 'Cover Story: SOH Magazine Brand Edit Issue',
  sohCoverExcerpt: 'Chronicles the journey of Punam Kularia and BNP Interiors from humble origins to executing landmark 5-star palatial properties for Taj, Oberoi, and Marriott.',
  imagePath: 'assets/images/soh/punam-kularia-visionary.jpg'
};

const teamMembers = [
  {
    fullName: 'Punam D. Kularia',
    slug: 'punam-d-kularia',
    designation: 'Founder & Managing Director',
    roleBio: 'Visionary leader who pioneered tech-enabled turnkey contracting and founded BNP Interiors in 2006.',
    imagePath: 'assets/images/soh/punam-kularia-soh.jpg',
    order: 1
  },
  {
    fullName: 'Gouri Kularia',
    slug: 'gouri-kularia',
    designation: 'Director',
    roleBio: 'Spearheading organizational governance, human capital development, and corporate social responsibility.',
    imagePath: 'assets/images/soh/punam-kularia-visionary.jpg',
    order: 2
  },
  {
    fullName: 'Ameet Babrekar',
    slug: 'ameet-babrekar',
    designation: 'Chief Executive Officer (CEO)',
    roleBio: 'Guiding corporate strategy, national business expansion, and high-value project execution frameworks.',
    imagePath: 'assets/images/team/ameet-babrekar.jpg',
    order: 3
  },
  {
    fullName: 'Ajay Masand',
    slug: 'ajay-masand',
    designation: 'Chief Operating Officer (COO)',
    roleBio: 'Directing on-site contracting operations, ERP supply chain logistics, and quality assurance nationwide.',
    imagePath: 'assets/images/team/ajay-masand.jpg',
    order: 4
  }
];

const timelineMilestones = [
  {
    year: '2006',
    title: 'Inception & Landmark ₹9 Cr Win',
    description: 'BNP Interiors established by Punamchand Kularia, securing and delivering a ₹9 crore contract for Shoppers Stop.',
    highlightMetric: '₹9 Crore Contract',
    order: 1
  },
  {
    year: '2011',
    title: 'Tier-1 BFSI & Corporate Fit-outs',
    description: 'Expanded nationwide footprint into tier-1 commercial fit-outs for HDFC Bank, Citibank, and Deutsche Bank.',
    highlightMetric: '50+ Banking Floors',
    order: 2
  },
  {
    year: '2016',
    title: 'Navi Mumbai High-Tech Facility',
    description: 'Commissioned 50,000 sq. ft. precision manufacturing plant in Navi Mumbai with German Homag CNC machinery.',
    highlightMetric: '50,000 Sq. Ft. Plant',
    order: 3
  },
  {
    year: '2020',
    title: 'Palatial 5-Star General Contracting',
    description: 'Entrusted with marquee palatial properties including Taj Palace Lucknow, Taj Ganga Kutir, and Taj Amer Jaipur.',
    highlightMetric: 'Taj & Oberoi Partner',
    order: 4
  },
  {
    year: '2024',
    title: '27-Acre Rajasthan Craft Village',
    description: 'Inaugurated dedicated 27-acre Craft Village campus preserving traditional architectural joinery and carving.',
    highlightMetric: '27 Acres Campus',
    order: 5
  },
  {
    year: '2026',
    title: '700+ Landmark Deliveries Nationwide',
    description: 'Celebrating 20+ years of industry leadership with over 700 successful projects delivered across 18+ Indian states.',
    highlightMetric: '700+ Projects Done',
    order: 6
  }
];

const testimonials = [
  {
    clientName: 'Sanjay Sharma',
    designation: 'Senior Vice President - Projects',
    organization: 'IHCL (Taj Hotels & Resorts)',
    projectName: 'Taj Palace, Lucknow',
    quote: 'BNP Interiors delivered our public areas and presidential suites with exemplary craftsmanship and meticulous attention to detail. Their ability to respect heritage aesthetics while maintaining strict schedules is commendable.',
    rating: 5,
    clientLogoPath: 'assets/images/portfolio/project_20.jpg',
    order: 1
  },
  {
    clientName: 'Vikramaditya Roy',
    designation: 'Executive Director - Real Estate & Infrastructure',
    organization: 'HDFC Bank Ltd.',
    projectName: 'HDFC Corporate Headquarters, Mumbai',
    quote: 'The speed, precision, and ERP transparency demonstrated by BNP Interiors during our large-scale corporate fit-out set a new benchmark for general contracting in the commercial sector.',
    rating: 5,
    clientLogoPath: 'assets/images/portfolio/district_150_hyderabad/1_1.jpg',
    order: 2
  },
  {
    clientName: 'Debanjan Sen',
    designation: 'Vice President - Hospitality Development',
    organization: 'Ambuja Neotia Group',
    projectName: 'Taj Ganga Kutir, Raichak',
    quote: 'From concept coordination to bespoke loose furniture crafted at their Navi Mumbai facility, BNP Interiors executed the resort with seamless turnkey professionalism.',
    rating: 5,
    clientLogoPath: 'assets/images/portfolio/project_22.jpg',
    order: 3
  }
];

const clientelePartners = [
  { clientName: 'Taj Hotels & Resorts (IHCL)', sector: 'Luxury Hospitality', featuredOrder: 1, isMarquee: true },
  { clientName: 'The Oberoi Group', sector: 'Luxury Hospitality', featuredOrder: 2, isMarquee: true },
  { clientName: 'Marriott International', sector: 'Luxury Hospitality', featuredOrder: 3, isMarquee: true },
  { clientName: 'Hyatt Hotels Corporation', sector: 'Luxury Hospitality', featuredOrder: 4, isMarquee: true },
  { clientName: 'Radisson Hotel Group', sector: 'Luxury Hospitality', featuredOrder: 5, isMarquee: true },
  { clientName: 'HDFC Bank Ltd.', sector: 'BFSI & Banking', featuredOrder: 6, isMarquee: true },
  { clientName: 'Deutsche Bank', sector: 'BFSI & Banking', featuredOrder: 7, isMarquee: true },
  { clientName: 'Citibank N.A.', sector: 'BFSI & Banking', featuredOrder: 8, isMarquee: true },
  { clientName: 'Motilal Oswal Financial Services', sector: 'BFSI & Banking', featuredOrder: 9, isMarquee: true },
  { clientName: 'Piramal Realty', sector: 'Real Estate', featuredOrder: 10, isMarquee: true },
  { clientName: 'Shoppers Stop Ltd.', sector: 'Retail & Lifestyle', featuredOrder: 11, isMarquee: true }
];

const mediaFeatures = [
  {
    title: 'Cover Story: The Visionary of Form & Finish',
    slug: 'the-visionary-of-form-and-finish',
    mediaType: 'Magazine Feature',
    publication: 'SOH Magazine (Brand Edit Issue)',
    publishDate: '2025',
    summary: 'Chronicles the journey of Mr. Punamchand D. Kularia and how BNP Interiors established itself as India’s foremost luxury contracting and bespoke joinery powerhouse.',
    highlightQuote: 'Crafting landmark environments requires bridging the timeless wisdom of master carpenters with the mathematical precision of modern CNC automation.',
    imagePath: 'assets/images/soh/punam-kularia-visionary.jpg',
    isFeatured: true,
    order: 1
  },
  {
    title: 'Excellence in Hospitality Contracting Award',
    slug: 'excellence-in-hospitality-contracting-award',
    mediaType: 'National Award',
    publication: 'Indian Hospitality Design Awards',
    publishDate: '2024',
    summary: 'Recognized for impeccable execution of palatial guest suites and public spaces at Taj Palace Lucknow and Taj Amer Jaipur.',
    highlightQuote: 'Honoring unmatched quality in turnkey interior execution and architectural joinery.',
    imagePath: 'assets/images/portfolio/project_20.jpg',
    isFeatured: true,
    order: 2
  }
];

const blogPosts = [
  {
    title: 'Engineering Palatial Luxury: Turnkey Contracting for 5-Star Heritage Hotels',
    slug: 'engineering-palatial-luxury-turnkey-contracting-heritage-hotels',
    category: 'Luxury Hospitality',
    author: 'BNP Studio',
    publishedDate: '2026-01-15',
    readTime: '6 min read',
    excerpt: 'How BNP Interiors translates intricate architectural motifs into durable, fire-retardant, acoustically certified installations for landmark hospitality destinations.',
    content: '<p>Hospitality spaces require an uncompromising synthesis of aesthetic luxury and institutional resilience. In this technical breakdown, we explore how 3D BIM clash detection and off-site pre-finishing reduce on-site snag lists by over 80%.</p>',
    imagePath: 'assets/images/portfolio/project_20.jpg',
    isFeatured: true
  },
  {
    title: 'The Role of In-House German CNC Automation in Bespoke Joinery',
    slug: 'role-of-in-house-cnc-automation-bespoke-joinery',
    category: 'Manufacturing',
    author: 'BNP Engineering Team',
    publishedDate: '2026-02-10',
    readTime: '5 min read',
    excerpt: 'Inside our 50,000 sq. ft. Navi Mumbai facility: examining how robotic spray lines and 5-axis CNC routing ensure micron-level tolerances.',
    content: '<p>Off-site manufacturing is the cornerstone of modern turnkey contracting. By producing dry-mockup assemblies in controlled conditions, client handover timelines are drastically accelerated.</p>',
    imagePath: 'assets/images/portfolio/project_22.jpg',
    isFeatured: true
  }
];

const faqItems = [
  {
    question: 'What is BNP Interiors turnkey general contracting scope?',
    answer: 'We provide full single-point accountability covering civil modifications, drywalling, MEP integration, ceiling systems, acoustic treatments, bespoke fixed joinery, and custom furniture manufacturing.',
    category: 'General Contracting',
    order: 1
  },
  {
    question: 'How does your Navi Mumbai factory accelerate site execution?',
    answer: 'By manufacturing over 70% of joinery, panelling, and casegoods off-site in our 50,000 sq. ft. facility with German CNC machinery, on-site installation time and dust/noise are reduced by more than half.',
    category: 'Manufacturing',
    order: 2
  },
  {
    question: 'Do you manage statutory approvals and BIM coordination?',
    answer: 'Yes. Our specialized in-house BIM and MEP teams coordinate clash detection and work hand-in-hand with project management consultants (PMCs) and architects.',
    category: 'BIM & Engineering',
    order: 3
  },
  {
    question: 'What is the typical project size and geographical coverage?',
    answer: 'We execute luxury projects ranging from 10,000 sq. ft. to over 500,000 sq. ft. across 18+ Indian states with dedicated resident site engineers.',
    category: 'Capabilities',
    order: 4
  }
];

const ctaSection = {
  kicker: 'COLLABORATE WITH BNP INTERIORS',
  headline: 'Ready to Bring Your Architectural Vision to Life?',
  subheadline: 'Partner with India’s premier luxury civil and interior contracting specialists for seamless turnkey delivery, unparalleled craftsmanship, and precision execution.',
  primaryButtonText: 'Initiate Tender / Contact Us',
  primaryButtonLink: 'contact.html',
  secondaryButtonText: 'Explore Portfolio',
  secondaryButtonLink: 'projects.html',
  bgImagePath: 'assets/images/portfolio/project_20.jpg'
};

const masterData = {
  siteSetting,
  heroSlides,
  services,
  metricsCounter,
  manufacturingFacility,
  founderProfile,
  teamMembers,
  timelineMilestones,
  testimonials,
  clientelePartners,
  mediaFeatures,
  blogPosts,
  faqItems,
  ctaSection,
  projects
};

const targetPath = path.join(dataDir, 'bnp-seed-data.json');
fs.writeFileSync(targetPath, JSON.stringify(masterData, null, 2), 'utf8');
console.log('Successfully generated bnp-seed-data.json with all 72 projects and website entities at:', targetPath);
