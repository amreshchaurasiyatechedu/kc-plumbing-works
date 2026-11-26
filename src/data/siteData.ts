export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: 'plumbing' | 'civil';
  featured?: boolean;
  enquiryTarget: 'general' | 'project';
  iconName:
    | 'Wrench'
    | 'Building2'
    | 'Home'
    | 'Briefcase'
    | 'Bath'
    | 'Droplets'
    | 'ArrowDownToLine'
    | 'Container'
    | 'GitCommitHorizontal'
    | 'ShieldAlert'
    | 'Waves'
    | 'Settings'
    | 'HardHat'
    | 'RefreshCw'
    | 'Hammer'
    | 'Disc'
    | 'Layers'
    | 'SquareDot'
    | 'Construction'
    | 'Route'
    | 'PaintBucket';
}

export interface ReviewItem {
  id: string;
  author: string;
  text: string;
  rating: number;
}

export type GalleryCategory =
  | 'All'
  | 'Plumbing Installation'
  | 'Bathroom Plumbing'
  | 'Building Plumbing'
  | 'Civil Work'
  | 'Core Cutting'
  | 'Pipeline Installation'
  | 'Completed Projects';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  imageUrl: string;
  alt: string;
  caption: string;
  isRepresentativeShowcase: boolean;
}

export const BUSINESS_INFO = {
  name: 'KC PLUMBING WORKS',
  category: 'Plumbing & Civil Services Provider',
  tagline: 'Quality Workmanship. Reliable Services. Best Value.',
  shortDescription:
    'Professional plumbing and civil services provider known for quality workmanship.',
  address: 'Vadavali Section, Ambernath, Maharashtra 421501, India',
  shortAddress: 'Vadavali Section, Ambernath, Maharashtra 421501',
  phoneDisplay: '+91 92718 43435',
  phoneHref: 'tel:+919271843435',
  whatsappHref: 'https://wa.me/919271843435',
  workingHours: 'Open 24 Hours',
  googleRating: '5.0',
  totalReviews: 288,
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=KC+PLUMBING+WORKS+Vadavali+Section+Ambernath+Maharashtra+421501',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Vadavali+Section,+Ambernath,+Maharashtra+421501,+India',
};

export const HERO_MEDIA = {
  imageUrl: '/src/assets/images/hero_plumbing_engineering_1795703961324.jpg',
  alt: 'Commercial and residential plumbing manifold piping and pressure gauge assembly on concrete construction site',
};

export const BUILDING_CONTRACT_MEDIA = {
  imageUrl: '/src/assets/images/building_plumbing_risers_1795703963146.jpg',
  alt: 'Multi-storey building vertical water supply and drainage riser pipes mounted along concrete shaft',
};

export const CORE_CUTTING_MEDIA = {
  imageUrl: '/src/assets/images/core_cutting_service_1795703961718.jpg',
  alt: 'Core cutting drill mounted on reinforced concrete wall for clean plumbing pipeline opening',
};

export const PLUMBING_SERVICES: ServiceItem[] = [
  {
    id: 'all-plumbing-work',
    title: 'All Types of Plumbing Work',
    description:
      'Complete plumbing execution for homes, shops, offices, and building projects in Ambernath.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'Wrench',
  },
  {
    id: 'complete-building-contracts',
    title: 'Complete Building Plumbing Contracts',
    description:
      'End-to-end plumbing contracting for new residential, commercial, and multi-storey buildings.',
    category: 'plumbing',
    featured: true,
    enquiryTarget: 'project',
    iconName: 'Building2',
  },
  {
    id: 'residential-plumbing',
    title: 'Residential Plumbing',
    description:
      'Dependable plumbing installations, upgrades, and repairs for apartments, bungalows, and houses.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'Home',
  },
  {
    id: 'commercial-plumbing',
    title: 'Commercial Plumbing',
    description:
      'Structured water supply and drainage piping for commercial complexes, offices, and retail spaces.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'Briefcase',
  },
  {
    id: 'bathroom-kitchen-plumbing',
    title: 'Bathroom & Kitchen Plumbing',
    description:
      'Concealed piping, sanitary fixture rough-in, tap connections, and kitchen drainage lines.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'Bath',
  },
  {
    id: 'water-pipeline-installation',
    title: 'Water Pipeline Installation',
    description:
      'Clean layout and fitting of internal and external water distribution pipelines.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'Droplets',
  },
  {
    id: 'underground-pipeline-work',
    title: 'Underground Pipeline Work',
    description:
      'Properly graded underground water supply and drainage line laying with durable jointing.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'ArrowDownToLine',
  },
  {
    id: 'overhead-water-tank',
    title: 'Overhead Water Tank Connections',
    description:
      'Overhead tank inlets, outlets, valve manifolds, overflow lines, and riser distribution systems.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'Container',
  },
  {
    id: 'pipe-fitting-replacement',
    title: 'Pipe Fitting & Replacement',
    description:
      'Replacement of damaged, corroded, or leaking pipe sections with properly aligned fittings.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'GitCommitHorizontal',
  },
  {
    id: 'water-leakage-repair',
    title: 'Water Leakage Repair',
    description:
      'Prompt detection and repair of pipe joint leaks, seepage points, and concealed line faults.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'ShieldAlert',
  },
  {
    id: 'drainage-sewage-systems',
    title: 'Drainage & Sewage Systems',
    description:
      'Soil, waste, and rainwater drainage line installation with proper slope and chamber connectivity.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'Waves',
  },
  {
    id: 'plumbing-maintenance-repairs',
    title: 'Plumbing Maintenance & Repairs',
    description:
      '24-hour repair support and routine plumbing maintenance for residential and commercial properties.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'Settings',
  },
  {
    id: 'new-construction-plumbing',
    title: 'New Construction Plumbing',
    description:
      'Stage-wise plumbing execution coordinated with civil construction schedules from slab to finishing.',
    category: 'plumbing',
    enquiryTarget: 'project',
    iconName: 'HardHat',
  },
  {
    id: 'plumbing-renovation-work',
    title: 'Plumbing Renovation Work',
    description:
      'Re-piping and layout upgrades for older bathrooms, kitchens, flats, and commercial premises.',
    category: 'plumbing',
    enquiryTarget: 'general',
    iconName: 'RefreshCw',
  },
];

export const CIVIL_SERVICES: ServiceItem[] = [
  {
    id: 'core-cutting-services',
    title: 'Core Cutting Services',
    description:
      'Dedicated diamond core cutting services for construction sites, building contracts, and pipeline openings.',
    category: 'civil',
    featured: true,
    enquiryTarget: 'general',
    iconName: 'Disc',
  },
  {
    id: 'concrete-wall-core-cutting',
    title: 'Concrete Wall Core Cutting',
    description:
      'Clean circular openings through concrete walls for plumbing pipes and service conduits.',
    category: 'civil',
    featured: true,
    enquiryTarget: 'general',
    iconName: 'SquareDot',
  },
  {
    id: 'slab-core-cutting',
    title: 'Slab Core Cutting',
    description:
      'Neat floor and ceiling slab openings aligned for vertical plumbing risers and drainage lines.',
    category: 'civil',
    featured: true,
    enquiryTarget: 'general',
    iconName: 'Layers',
  },
  {
    id: 'all-civil-works',
    title: 'All Types of Civil Works',
    description:
      'General masonry, plastering, flooring preparation, and building civil work across Ambernath.',
    category: 'civil',
    enquiryTarget: 'general',
    iconName: 'Hammer',
  },
  {
    id: 'plumbing-related-civil',
    title: 'Plumbing-Related Civil Work',
    description:
      'Wall chasing, pipe concealment, inspection chamber construction, and neat post-plumbing finishing.',
    category: 'civil',
    enquiryTarget: 'general',
    iconName: 'Construction',
  },
  {
    id: 'pipeline-installation-support',
    title: 'Pipeline Installation Support',
    description:
      'Trenching, bedding, thrust support, and masonry backfilling for external and site pipelines.',
    category: 'civil',
    enquiryTarget: 'general',
    iconName: 'Route',
  },
  {
    id: 'building-renovation-work',
    title: 'Building Renovation Work',
    description:
      'Civil alteration, waterproofing preparation, and structural repair support during renovations.',
    category: 'civil',
    enquiryTarget: 'project',
    iconName: 'PaintBucket',
  },
  {
    id: 'civil-repair-maintenance',
    title: 'Civil Repair and Maintenance',
    description:
      'Reliable repair of damaged plaster, brickwork, sunken bathroom slabs, and drainage chambers.',
    category: 'civil',
    enquiryTarget: 'general',
    iconName: 'Wrench',
  },
  {
    id: 'residential-civil-work',
    title: 'Residential Civil Work',
    description:
      'Home civil modifications, bathroom civil preparation, and domestic property upkeep.',
    category: 'civil',
    enquiryTarget: 'general',
    iconName: 'Home',
  },
  {
    id: 'commercial-civil-work',
    title: 'Commercial Civil Work',
    description:
      'Practical civil contracting support for shops, offices, and commercial building sites.',
    category: 'civil',
    enquiryTarget: 'project',
    iconName: 'Building2',
  },
];

export const BUILDING_CONTRACT_CATEGORIES = [
  'Residential Buildings',
  'Commercial Buildings',
  'Apartment Buildings',
  'Multi-Storey Buildings',
  'New Construction Projects',
  'Renovation Projects',
];

export const BUILDING_CONTRACT_SCOPE = [
  'Complete Building Plumbing Work',
  'Water Supply Systems',
  'Drainage & Sewage Pipelines',
  'Internal & External Plumbing',
  'Bathroom & Kitchen Connections',
  'Multi-Floor Plumbing Installation',
];

export const CORE_CUTTING_HIGHLIGHTS = [
  'Core Cutting Enquiries',
  'Building Project Requirements',
  'Plumbing Pipeline Openings',
  'Residential & Commercial Projects',
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: '5.0 Google Rating (288 Reviews)',
    description: 'Consistently rated 5.0 out of 5 across 288 customer reviews.',
  },
  {
    title: 'Quality Workmanship',
    description: 'Careful pipe alignment, clean finishing, and durable execution.',
  },
  {
    title: 'Professional Plumbing & Civil Services',
    description: 'Coordinated plumbing, civil work, and core cutting from one team.',
  },
  {
    title: 'Competitive & Affordable Pricing',
    description: 'Fair, transparent quotations tailored to your project scope.',
  },
  {
    title: 'Residential & Commercial Projects',
    description: 'Equipped for individual homes, shops, and commercial spaces.',
  },
  {
    title: 'Complete Building Plumbing Contracts',
    description: 'Full-building plumbing execution from initial layout to completion.',
  },
  {
    title: '24/7 Service Availability',
    description: 'Available 24 hours for urgent plumbing repairs and site support.',
  },
  {
    title: 'Customer Satisfaction',
    description: 'Polite conduct, clear communication, and dependable follow-through.',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'review-ram-chauhan',
    author: 'Ram Chauhan',
    text: 'Good service, polite behaviour, and quality work.',
    rating: 5,
  },
  {
    id: 'review-mohammad-saeid-qadri',
    author: 'Mohammad Saeid Qadri',
    text: 'The service provider is knowledgeable and provides good plumbing services.',
    rating: 5,
  },
  {
    id: 'review-laxmi-gavander',
    author: 'LAXMI GAVANDER',
    text: 'The service was quick, good finishing work, good job satisfied.',
    rating: 5,
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Plumbing Installation',
  'Bathroom Plumbing',
  'Building Plumbing',
  'Civil Work',
  'Core Cutting',
  'Pipeline Installation',
  'Completed Projects',
];

// Modular gallery list — KC PLUMBING WORKS can replace imageUrl entries with actual site photographs anytime.
// Current visual assets are transparently marked as representative service showcase illustrations.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Multi-Line Plumbing Manifold & Valve Assembly',
    category: 'Plumbing Installation',
    imageUrl: '/src/assets/images/hero_plumbing_engineering_1795703961324.jpg',
    alt: 'Representative service showcase of commercial water supply manifold and brass valves',
    caption: 'Service Showcase · Representative Work Example',
    isRepresentativeShowcase: true,
  },
  {
    id: 'gal-2',
    title: 'Concealed Bathroom Diverter & Wall Piping',
    category: 'Bathroom Plumbing',
    imageUrl: '/src/assets/images/residential_bath_plumbing_1795703962499.jpg',
    alt: 'Representative service showcase of concealed bathroom hot and cold water piping',
    caption: 'Service Showcase · Representative Work Example',
    isRepresentativeShowcase: true,
  },
  {
    id: 'gal-3',
    title: 'Multi-Storey Vertical Plumbing Shaft Risers',
    category: 'Building Plumbing',
    imageUrl: '/src/assets/images/building_plumbing_risers_1795703963146.jpg',
    alt: 'Representative service showcase of building shaft water and drainage riser pipes',
    caption: 'Service Showcase · Representative Work Example',
    isRepresentativeShowcase: true,
  },
  {
    id: 'gal-4',
    title: 'Underground Pipeline Trench & Inspection Chamber',
    category: 'Civil Work',
    imageUrl: '/src/assets/images/civil_pipeline_trench_1795703963855.jpg',
    alt: 'Representative service showcase of civil pipeline trenching and inspection chamber brickwork',
    caption: 'Service Showcase · Representative Work Example',
    isRepresentativeShowcase: true,
  },
  {
    id: 'gal-5',
    title: 'Concrete Wall Core Cutting Operation',
    category: 'Core Cutting',
    imageUrl: '/src/assets/images/core_cutting_service_1795703961718.jpg',
    alt: 'Representative service showcase of core cutting machine mounted on reinforced concrete wall',
    caption: 'Service Showcase · Representative Work Example',
    isRepresentativeShowcase: true,
  },
  {
    id: 'gal-6',
    title: 'Overhead Water Tank Distribution Manifold',
    category: 'Pipeline Installation',
    imageUrl: '/src/assets/images/overhead_tank_piping_1795703964671.jpg',
    alt: 'Representative service showcase of overhead water tank piping and isolation valve manifold',
    caption: 'Service Showcase · Representative Work Example',
    isRepresentativeShowcase: true,
  },
];

export const SERVICE_AREAS = [
  {
    name: 'Vadavali Section, Ambernath',
    badge: 'Primary Office Base',
    description: 'Primary base located at Vadavali Section, Ambernath, Maharashtra 421501.',
  },
  {
    name: 'Ambernath East & Ambernath West',
    badge: 'Primary Service Zone',
    description: '24-hour residential, commercial, and building plumbing coverage across Ambernath.',
  },
  {
    name: 'Surrounding Areas',
    badge: 'Available on Request',
    description: 'Enquire for building contracts, civil work, and core cutting across nearby localities.',
  },
];

export const PROJECT_SERVICE_OPTIONS = [
  'Complete Building Plumbing Work',
  'Water Supply Systems',
  'Drainage & Sewage Pipelines',
  'Bathroom & Kitchen Connections',
  'Core Cutting Services',
  'Civil & Renovation Work',
];

export interface FaqItem {
  id: string;
  topic: 'Service Areas' | 'Booking Process' | 'Project Timelines';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-service-areas',
    topic: 'Service Areas',
    question: 'Which areas does KC PLUMBING WORKS serve?',
    answer:
      'We are based at Vadavali Section, Ambernath (Maharashtra 421501) and serve residential, commercial, and building sites across Ambernath East and Ambernath West. We also undertake building contracts, civil work, and core cutting in surrounding areas on enquiry.',
  },
  {
    id: 'faq-availability',
    topic: 'Service Areas',
    question: 'Are you available for 24-hour or urgent plumbing requirements?',
    answer:
      'Yes. KC PLUMBING WORKS is open 24 hours for urgent plumbing repairs, water leakage issues, and site assistance. You can call +91 92718 43435 or message us on WhatsApp directly at any time.',
  },
  {
    id: 'faq-booking-process',
    topic: 'Booking Process',
    question: 'How do I book a plumbing service, core cutting job, or site visit?',
    answer:
      'Call +91 92718 43435, message us on WhatsApp, or submit the General Service Enquiry form with your service requirement and location. For larger building or civil contracts, use the Building & Civil Project Enquiry tab so we can review your floor count and project scope.',
  },
  {
    id: 'faq-quotations',
    topic: 'Booking Process',
    question: 'How are quotations prepared before starting work?',
    answer:
      'Once you share your work details—or after an on-site assessment for plumbing, civil, or core cutting work—we discuss the exact scope, materials, and execution steps and provide a clear quotation with competitive pricing before work begins.',
  },
  {
    id: 'faq-project-timelines',
    topic: 'Project Timelines',
    question: 'How are project timelines planned for complete building plumbing contracts?',
    answer:
      'Timelines depend on the project type, number of floors, and whether the site is new construction or renovation. For building contracts, we plan plumbing rough-ins, riser lines, core cutting openings, and finishing stages to align smoothly with your civil construction schedule.',
  },
  {
    id: 'faq-single-team',
    topic: 'Project Timelines',
    question: 'Can plumbing, core cutting, and related civil work be scheduled together?',
    answer:
      'Yes. Because we handle all types of plumbing work, concrete wall and slab core cutting, and plumbing-related civil work under one roof, there are fewer handoff delays between separate contractors.',
  },
];

