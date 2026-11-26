export type Language = 'en' | 'mr';

export interface WorkflowStepTranslation {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  outcome: string;
}

export interface TranslationBundle {
  nav: {
    home: string;
    about: string;
    services: string;
    buildingContracts: string;
    coreCutting: string;
    gallery: string;
    reviews: string;
    contact: string;
    getQuote: string;
    openMenu: string;
    closeMenu: string;
    switchToDark: string;
    switchToLight: string;
  };
  hero: {
    kicker: string;
    heading: string;
    subtitle: string;
    getQuotation: string;
    callNow: string;
    whatsappUs: string;
    tagline: string;
    mediaCaptionTitle: string;
    mediaCaptionSub: string;
    hoursTag: string;
    trustHighlights: { value: string; label: string; mono: boolean }[];
  };
  about: {
    kicker: string;
    heading: string;
    p1: string;
    p2: string;
    tagline: string;
    location: string;
    howWeWork: string;
    highlights: string[];
  };
  services: {
    kicker: string;
    heading: string;
    subtitle: string;
    tabAll: string;
    tabPlumbing: string;
    tabCivil: string;
    plumbingKicker: string;
    plumbingHeading: string;
    plumbingDesc: string;
    civilKicker: string;
    civilHeading: string;
    civilDesc: string;
    keySpecialty: string;
    enquireNow: string;
    items: Record<string, { title: string; description: string }>;
  };
  buildingContracts: {
    kicker: string;
    heading: string;
    description: string;
    mediaLabel: string;
    mediaSub: string;
    categoriesTitle: string;
    categories: string[];
    scopeTitle: string;
    scope: string[];
    cta: string;
  };
  coreCutting: {
    kicker: string;
    heading: string;
    description: string;
    highlights: string[];
    cta: string;
    mediaTitle: string;
    mediaSub: string;
  };
  workflow: {
    kicker: string;
    heading: string;
    subtitle: string;
    ctaText: string;
    ctaButton: string;
    steps: WorkflowStepTranslation[];
  };
  whyChoose: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: { title: string; description: string }[];
  };
  reviews: {
    kicker: string;
    heading: string;
    subtitle: string;
    totalReviewsLabel: string;
    viewAllBtn: string;
    googleReviewLabel: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subtitle: string;
    immediateTitle: string;
    immediateDesc: string;
    sendEnquiry: string;
    items: { id: string; topic: string; question: string; answer: string }[];
  };
  gallery: {
    kicker: string;
    heading: string;
    subtitle: string;
    categories: Record<string, string>;
    showcaseCaption: string;
    emptyTitle: string;
    emptyDesc: string;
    requestRefs: string;
    viewShowcase: string;
    items: Record<string, { title: string }>;
  };
  serviceAreas: {
    kicker: string;
    heading: string;
    subtitle: string;
    workingHours: string;
    getDirections: string;
    openMaps: string;
    areas: { name: string; badge: string; description: string }[];
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    tabGeneral: string;
    tabProject: string;
    autoOpenWhatsApp: string;
    whatsappReadyNote: string;
    openWhatsAppNow: string;
    general: {
      nameLabel: string;
      namePlaceholder: string;
      mobileLabel: string;
      serviceLabel: string;
      locationLabel: string;
      locationPlaceholder: string;
      descLabel: string;
      descPlaceholder: string;
      submit: string;
      submitting: string;
      whatsappFollowUp: string;
      errName: string;
      errPhone: string;
      errLocation: string;
      errDesc: string;
      errNetwork: string;
    };
    project: {
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      locationLabel: string;
      locationPlaceholder: string;
      typeLabel: string;
      floorsLabel: string;
      floorsPlaceholder: string;
      stageLabel: string;
      stageNew: string;
      stageRenovation: string;
      servicesLabel: string;
      descLabel: string;
      descPlaceholder: string;
      submit: string;
      submitting: string;
      whatsappFollowUp: string;
      errName: string;
      errPhone: string;
      errLocation: string;
      errFloors: string;
      errServices: string;
      errDesc: string;
      errNetwork: string;
      projectTypes: string[];
      serviceOptions: string[];
    };
    info: {
      kicker: string;
      description: string;
      addressLabel: string;
      addressValue: string;
      phoneLabel: string;
      hoursLabel: string;
      hoursValue: string;
      callNow: string;
      whatsapp: string;
      directions: string;
    };
  };
  footer: {
    description: string;
    navTitle: string;
    officeTitle: string;
    whatsappSupport: string;
    rights: string;
    region: string;
  };
  floating: {
    whatsappAria: string;
    callAria: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      buildingContracts: 'Building Contracts',
      coreCutting: 'Core Cutting',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact Us',
      getQuote: 'Get a Quote',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
    },
    hero: {
      kicker: 'Plumbing & Civil Services Provider · Vadavali Section, Ambernath, Maharashtra 421501',
      heading: 'Complete Plumbing & Civil Solutions Under One Roof.',
      subtitle:
        'From professional plumbing installations and complete building contracts to civil services and core cutting, KC PLUMBING WORKS delivers reliable solutions with quality workmanship and competitive pricing.',
      getQuotation: 'Get a Free Quotation',
      callNow: 'Call Now',
      whatsappUs: 'WhatsApp Us',
      tagline: 'Quality Workmanship. Reliable Services. Best Value.',
      mediaCaptionTitle: 'Plumbing Installations, Building Contracts & Core Cutting',
      mediaCaptionSub: 'Ambernath, Maharashtra',
      hoursTag: 'Open 24 Hours',
      trustHighlights: [
        { value: '5.0 / 5', label: 'Google Rating (288 Reviews)', mono: true },
        { value: '24/7', label: 'Availability', mono: true },
        { value: 'Full Scope', label: 'Plumbing & Civil Services', mono: false },
        { value: 'All Scales', label: 'Residential & Commercial Projects', mono: false },
      ],
    },
    about: {
      kicker: '01. Company Overview · Ambernath',
      heading: 'About KC PLUMBING WORKS',
      p1: 'KC PLUMBING WORKS provides professional plumbing and civil services in Ambernath and surrounding areas. We handle all types of plumbing installations, repair work, civil services, core cutting, and complete plumbing requirements for residential and commercial projects.',
      p2: 'Our focus is on quality workmanship, reliable service, proper execution, and competitive pricing. Whether you need a minor plumbing repair or a complete plumbing installation for a building project, KC PLUMBING WORKS is ready to assist.',
      tagline: 'Quality Workmanship. Reliable Services. Best Value.',
      location: 'Vadavali Section, Ambernath, Maharashtra 421501',
      howWeWork: 'How We Work',
      highlights: [
        'Professional Workmanship',
        'Quality-Focused Services',
        'Competitive Pricing',
        'Residential & Commercial Solutions',
        'Reliable Customer Support',
        '24/7 Availability',
      ],
    },
    services: {
      kicker: '02. Capabilities · Plumbing & Civil Contracting',
      heading: 'Our Plumbing, Civil & Core Cutting Services',
      subtitle:
        'Practical execution for residential repairs, commercial properties, underground pipelines, complete building contracts, and core cutting.',
      tabAll: 'All Services (24)',
      tabPlumbing: 'Plumbing (14)',
      tabCivil: 'Civil & Core Cutting (10)',
      plumbingKicker: 'Category A · 14 Specialized Services',
      plumbingHeading: 'Plumbing Services',
      plumbingDesc:
        'From leakage repairs, bathroom & kitchen plumbing, and overhead tank connections to underground lines and complete building plumbing contracts.',
      civilKicker: 'Category B · Featuring Core Cutting Services',
      civilHeading: 'Civil & Construction Services',
      civilDesc:
        'Core cutting for concrete walls and slabs, plumbing-related civil work, pipeline installation support, and residential or commercial civil works.',
      keySpecialty: 'Key Specialty',
      enquireNow: 'Enquire Now',
      items: {
        'all-plumbing-work': {
          title: 'All Types of Plumbing Work',
          description:
            'Complete plumbing execution for homes, shops, offices, and building projects in Ambernath.',
        },
        'complete-building-contracts': {
          title: 'Complete Building Plumbing Contracts',
          description:
            'End-to-end plumbing contracting for new residential, commercial, and multi-storey buildings.',
        },
        'residential-plumbing': {
          title: 'Residential Plumbing',
          description:
            'Dependable plumbing installations, upgrades, and repairs for apartments, bungalows, and houses.',
        },
        'commercial-plumbing': {
          title: 'Commercial Plumbing',
          description:
            'Structured water supply and drainage piping for commercial complexes, offices, and retail spaces.',
        },
        'bathroom-kitchen-plumbing': {
          title: 'Bathroom & Kitchen Plumbing',
          description:
            'Concealed piping, sanitary fixture rough-in, tap connections, and kitchen drainage lines.',
        },
        'water-pipeline-installation': {
          title: 'Water Pipeline Installation',
          description:
            'Clean layout and fitting of internal and external water distribution pipelines.',
        },
        'underground-pipeline-work': {
          title: 'Underground Pipeline Work',
          description:
            'Properly graded underground water supply and drainage line laying with durable jointing.',
        },
        'overhead-water-tank': {
          title: 'Overhead Water Tank Connections',
          description:
            'Overhead tank inlets, outlets, valve manifolds, overflow lines, and riser distribution systems.',
        },
        'pipe-fitting-replacement': {
          title: 'Pipe Fitting & Replacement',
          description:
            'Replacement of damaged, corroded, or leaking pipe sections with properly aligned fittings.',
        },
        'water-leakage-repair': {
          title: 'Water Leakage Repair',
          description:
            'Prompt detection and repair of pipe joint leaks, seepage points, and concealed line faults.',
        },
        'drainage-sewage-systems': {
          title: 'Drainage & Sewage Systems',
          description:
            'Soil, waste, and rainwater drainage line installation with proper slope and chamber connectivity.',
        },
        'plumbing-maintenance-repairs': {
          title: 'Plumbing Maintenance & Repairs',
          description:
            '24-hour repair support and routine plumbing maintenance for residential and commercial properties.',
        },
        'new-construction-plumbing': {
          title: 'New Construction Plumbing',
          description:
            'Stage-wise plumbing execution coordinated with civil construction schedules from slab to finishing.',
        },
        'plumbing-renovation-work': {
          title: 'Plumbing Renovation Work',
          description:
            'Re-piping and layout upgrades for older bathrooms, kitchens, flats, and commercial premises.',
        },
        'core-cutting-services': {
          title: 'Core Cutting Services',
          description:
            'Dedicated diamond core cutting services for construction sites, building contracts, and pipeline openings.',
        },
        'concrete-wall-core-cutting': {
          title: 'Concrete Wall Core Cutting',
          description:
            'Clean circular openings through concrete walls for plumbing pipes and service conduits.',
        },
        'slab-core-cutting': {
          title: 'Slab Core Cutting',
          description:
            'Neat floor and ceiling slab openings aligned for vertical plumbing risers and drainage lines.',
        },
        'all-civil-works': {
          title: 'All Types of Civil Works',
          description:
            'General masonry, plastering, flooring preparation, and building civil work across Ambernath.',
        },
        'plumbing-related-civil': {
          title: 'Plumbing-Related Civil Work',
          description:
            'Wall chasing, pipe concealment, inspection chamber construction, and neat post-plumbing finishing.',
        },
        'pipeline-installation-support': {
          title: 'Pipeline Installation Support',
          description:
            'Trenching, bedding, thrust support, and masonry backfilling for external and site pipelines.',
        },
        'building-renovation-work': {
          title: 'Building Renovation Work',
          description:
            'Civil alteration, waterproofing preparation, and structural repair support during renovations.',
        },
        'civil-repair-maintenance': {
          title: 'Civil Repair and Maintenance',
          description:
            'Reliable repair of damaged plaster, brickwork, sunken bathroom slabs, and drainage chambers.',
        },
        'residential-civil-work': {
          title: 'Residential Civil Work',
          description:
            'Home civil modifications, bathroom civil preparation, and domestic property upkeep.',
        },
        'commercial-civil-work': {
          title: 'Commercial Civil Work',
          description:
            'Practical civil contracting support for shops, offices, and commercial building sites.',
        },
      },
    },
    buildingContracts: {
      kicker: '03. Large-Scale Project Contracting',
      heading: 'Complete Building Plumbing Contracts – From Planning to Execution',
      description:
        'KC PLUMBING WORKS undertakes complete plumbing work for new construction and existing buildings. We provide plumbing installation and pipeline solutions for residential and commercial projects with a focus on quality workmanship and competitive pricing.',
      mediaLabel: 'Residential & Commercial Contracts',
      mediaSub: 'Multi-Floor Plumbing & Riser Execution',
      categoriesTitle: 'Project Categories',
      categories: [
        'Residential Buildings',
        'Commercial Buildings',
        'Apartment Buildings',
        'Multi-Storey Buildings',
        'New Construction Projects',
        'Renovation Projects',
      ],
      scopeTitle: 'Contract Scope Highlights',
      scope: [
        'Complete Building Plumbing Work',
        'Water Supply Systems',
        'Drainage & Sewage Pipelines',
        'Internal & External Plumbing',
        'Bathroom & Kitchen Connections',
        'Multi-Floor Plumbing Installation',
      ],
      cta: 'Have a Building Project? Request a Quotation',
    },
    coreCutting: {
      kicker: '04. Specialized Service · Concrete Wall & Slab Core Cutting',
      heading: 'Professional Core Cutting Services',
      description:
        'Looking for dependable core cutting services for your construction or plumbing project? KC PLUMBING WORKS delivers accurate concrete wall and slab core cutting tailored to your project requirements.',
      highlights: [
        'Core Cutting Enquiries',
        'Building Project Requirements',
        'Plumbing Pipeline Openings',
        'Residential & Commercial Projects',
      ],
      cta: 'Enquire About Core Cutting',
      mediaTitle: 'Residential & Commercial Core Cutting Support',
      mediaSub: 'Wall & Slab Pipeline Openings',
    },
    workflow: {
      kicker: '05. Our Workflow · Transparent Process',
      heading: 'How We Take Your Work from Consultation to Completion',
      subtitle:
        'A clear, step-by-step process so homeowners, businesses, and builders in Ambernath always know what happens next.',
      ctaText: 'Ready to discuss your repair, core cutting, or building project?',
      ctaButton: 'Start Step 1: Book Consultation',
      steps: [
        {
          stepNumber: '01',
          title: 'Consultation & Enquiry',
          subtitle: 'Call, WhatsApp, or Online Form',
          description:
            'Share your plumbing repair, core cutting, or building contract requirement along with your location in Ambernath or surrounding areas.',
          outcome: 'Immediate response 24/7',
        },
        {
          stepNumber: '02',
          title: 'Site Visit & Clear Quotation',
          subtitle: 'Scope Review & Fair Pricing',
          description:
            'We assess the site conditions, pipeline layout, or floor count and provide a transparent, competitive quotation before work begins.',
          outcome: 'Clear scope & budget clarity',
        },
        {
          stepNumber: '03',
          title: 'Skilled Execution',
          subtitle: 'Plumbing, Civil & Core Cutting',
          description:
            'Our team executes the installation, core cutting, or repair with clean alignment, proper slope, and minimal site disruption.',
          outcome: 'Quality workmanship on schedule',
        },
        {
          stepNumber: '04',
          title: 'Testing & Handover',
          subtitle: 'Leak Check & Clean Finishing',
          description:
            'We test water pressure, drainage flow, and pipe joints, complete any plumbing-related civil finishing, and hand over the site cleanly.',
          outcome: 'Verified work & ongoing support',
        },
      ],
    },
    whyChoose: {
      kicker: '06. Trust & Reliability',
      heading: 'Your Project Deserves Quality Work',
      subtitle:
        'We focus on delivering reliable plumbing and civil solutions backed by professional workmanship and fair value.',
      items: [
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
      ],
    },
    reviews: {
      kicker: '07. Verified Customer Feedback',
      heading: 'Google Customer Reviews',
      subtitle: 'KC PLUMBING WORKS, Ambernath · Google Business Profile Feedback',
      totalReviewsLabel: 'Total Reviews',
      viewAllBtn: 'View All Google Reviews',
      googleReviewLabel: 'Google Review',
    },
    faq: {
      kicker: '08. Common Questions',
      heading: 'Frequently Asked Questions',
      subtitle:
        'Answers to common questions about our service areas in Ambernath, booking process, and how we schedule plumbing, core cutting, and building contracts.',
      immediateTitle: 'Need an immediate answer?',
      immediateDesc:
        'Speak directly with KC PLUMBING WORKS (Open 24 Hours) for urgent repairs or site visits.',
      sendEnquiry: 'Send Enquiry',
      items: [
        {
          id: 'faq-service-areas',
          topic: 'Service Areas',
          question: 'Which areas does KC PLUMBING WORKS serve?',
          answer:
            'We are based at Vadavali Section, Ambernath (Maharashtra 421501) and serve residential, commercial, and building sites across Ambernath East and Ambernath West. We also undertake building contracts, civil work, and core cutting in nearby surrounding areas on enquiry.',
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
      ],
    },
    gallery: {
      kicker: '09. Work & Capability Gallery',
      heading: 'Project & Service Showcase Gallery',
      subtitle:
        'Explore our plumbing installation, core cutting, civil work, and building pipeline capabilities. Representative service illustrations are clearly labeled below while on-site project photos are updated by KC PLUMBING WORKS.',
      categories: {
        All: 'All',
        'Plumbing Installation': 'Plumbing Installation',
        'Bathroom Plumbing': 'Bathroom Plumbing',
        'Building Plumbing': 'Building Plumbing',
        'Civil Work': 'Civil Work',
        'Core Cutting': 'Core Cutting',
        'Pipeline Installation': 'Pipeline Installation',
        'Completed Projects': 'Completed Projects',
      },
      showcaseCaption: 'Service Showcase · Representative Work Example',
      emptyTitle: 'Completed Site Photographs',
      emptyDesc:
        'We never present stock or illustrative visuals as completed KC PLUMBING WORKS job-site photographs. Request recent project references in Ambernath directly during your quotation call or enquiry.',
      requestRefs: 'Request Project References',
      viewShowcase: 'View Service Showcase',
      items: {
        'gal-1': { title: 'Multi-Line Plumbing Manifold & Valve Assembly' },
        'gal-2': { title: 'Concealed Bathroom Diverter & Wall Piping' },
        'gal-3': { title: 'Multi-Storey Vertical Plumbing Shaft Risers' },
        'gal-4': { title: 'Underground Pipeline Trench & Inspection Chamber' },
        'gal-5': { title: 'Concrete Wall Core Cutting Operation' },
        'gal-6': { title: 'Overhead Water Tank Distribution Manifold' },
      },
    },
    serviceAreas: {
      kicker: '10. Service Coverage & Location',
      heading: 'Serving Ambernath & Surrounding Areas',
      subtitle:
        'Headquartered at Vadavali Section, Ambernath, Maharashtra 421501. Ready 24 hours for service calls, core cutting requirements, and building contracts.',
      workingHours: 'Open 24 Hours',
      getDirections: 'Get Directions',
      openMaps: 'Open in Google Maps',
      areas: [
        {
          name: 'Vadavali Section, Ambernath',
          badge: 'Primary Office Base',
          description: 'Primary base located at Vadavali Section, Ambernath, Maharashtra 421501.',
        },
        {
          name: 'Ambernath East & Ambernath West',
          badge: 'Primary Service Zone',
          description:
            '24-hour residential, commercial, and building plumbing coverage across Ambernath.',
        },
        {
          name: 'Surrounding Areas',
          badge: 'Available on Request',
          description:
            'Enquire for building contracts, civil work, and core cutting across nearby localities.',
        },
      ],
    },
    contact: {
      kicker: '11. Enquiries & Contact',
      heading: 'Request a Service Call or Building Quotation',
      subtitle:
        'Choose General Service Enquiry for repairs, core cutting, or home plumbing, or select Building & Civil Project Enquiry for full-building contracts.',
      tabGeneral: 'General Service Enquiry',
      tabProject: 'Building & Civil Project Enquiry',
      autoOpenWhatsApp: 'Automatically open WhatsApp chat with a pre-filled summary on submission',
      whatsappReadyNote:
        'WhatsApp notification prepared with your enquiry origin and reference ID:',
      openWhatsAppNow: 'Open WhatsApp Chat Now',
      general: {
        nameLabel: 'Customer Name',
        namePlaceholder: 'Your full name',
        mobileLabel: 'Mobile Number',
        serviceLabel: 'Service Required',
        locationLabel: 'Location',
        locationPlaceholder: 'e.g., Vadavali Section, Ambernath',
        descLabel: 'Description of Work',
        descPlaceholder: 'Describe your plumbing, civil, or core cutting requirement...',
        submit: 'Submit Enquiry',
        submitting: 'Submitting...',
        whatsappFollowUp: 'Also send these details via WhatsApp',
        errName: 'Please enter your full name.',
        errPhone: 'Please enter a valid 10-digit mobile number.',
        errLocation: 'Please enter your location in or near Ambernath.',
        errDesc: 'Please provide a brief description of the work required.',
        errNetwork:
          'Network error while submitting your enquiry. Please call +91 92718 43435 directly.',
      },
      project: {
        nameLabel: 'Name / Company Name',
        namePlaceholder: 'Your name or builder / firm name',
        contactLabel: 'Contact Number',
        locationLabel: 'Project Location',
        locationPlaceholder: 'Site area / city',
        typeLabel: 'Project Type',
        floorsLabel: 'Number of Floors',
        floorsPlaceholder: 'e.g., G+7',
        stageLabel: 'New Construction or Renovation',
        stageNew: 'New Construction',
        stageRenovation: 'Renovation',
        servicesLabel: 'Required Services',
        descLabel: 'Project Description',
        descPlaceholder:
          'Share your approximate timeline, plumbing/civil/core cutting scope, and current site stage...',
        submit: 'Request Project Quotation',
        submitting: 'Submitting...',
        whatsappFollowUp: 'Also send project details via WhatsApp',
        errName: 'Please enter your name or company name.',
        errPhone: 'Please enter a valid 10-digit contact number.',
        errLocation: 'Please enter the project location.',
        errFloors: 'Please specify the number of floors.',
        errServices: 'Please select at least one required service.',
        errDesc: 'Please provide your project scope and requirements.',
        errNetwork:
          'Network error while submitting your quotation request. Please call +91 92718 43435 directly.',
        projectTypes: [
          'Residential Building',
          'Commercial Building',
          'Apartment Building',
          'Multi-Storey Building',
          'Bungalow / Villa',
          'Other Building Project',
        ],
        serviceOptions: [
          'Complete Building Plumbing Work',
          'Water Supply Systems',
          'Drainage & Sewage Pipelines',
          'Bathroom & Kitchen Connections',
          'Core Cutting Services',
          'Civil & Renovation Work',
        ],
      },
      info: {
        kicker: 'Direct Contact Details',
        description:
          'Professional plumbing and civil services provider known for quality workmanship.',
        addressLabel: 'Address',
        addressValue: 'Vadavali Section, Ambernath, Maharashtra 421501, India',
        phoneLabel: 'Phone',
        hoursLabel: 'Working Hours',
        hoursValue: 'Open 24 Hours',
        callNow: 'Call Now',
        whatsapp: 'WhatsApp',
        directions: 'Get Directions',
      },
    },
    footer: {
      description:
        'Professional plumbing and civil services provider known for quality workmanship. Serving residential, commercial, and building construction projects in Ambernath.',
      navTitle: 'Navigation',
      officeTitle: 'Office & Hours',
      whatsappSupport: 'WhatsApp Support · Open 24 Hours',
      rights: 'All rights reserved.',
      region: 'Plumbing & Civil Services Provider · Ambernath, Maharashtra 421501',
    },
    floating: {
      whatsappAria: 'Chat on WhatsApp with KC PLUMBING WORKS',
      callAria: 'Call KC PLUMBING WORKS now',
    },
  },
  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'आमच्याबद्दल',
      services: 'सेवा',
      buildingContracts: 'बिल्डिंग कॉन्ट्रॅक्ट्स',
      coreCutting: 'कोर कटिंग',
      gallery: 'गॅलरी',
      reviews: 'अभिप्राय',
      contact: 'संपर्क',
      getQuote: 'कोटेशन मिळवा',
      openMenu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
      switchToDark: 'डार्क मोड सुरू करा',
      switchToLight: 'लाईट मोड सुरू करा',
    },
    hero: {
      kicker: 'प्लंबिंग आणि सिव्हिल सेवा · वडवली सेक्शन, अंबरनाथ, महाराष्ट्र ४२१५०१',
      heading: 'सर्व प्लंबिंग आणि सिव्हिल कामे एकाच छताखाली.',
      subtitle:
        'व्यावसायिक प्लंबिंग इंस्टॉलेशन आणि संपूर्ण बिल्डिंग कॉन्ट्रॅक्ट्सपासून ते सिव्हिल कामे आणि कोर कटिंगपर्यंत, KC PLUMBING WORKS उत्तम कारागिरी आणि योग्य दरात विश्वासार्ह सेवा देते.',
      getQuotation: 'मोफत कोटेशन मिळवा',
      callNow: 'आता कॉल करा',
      whatsappUs: 'व्हॉट्सॲप करा',
      tagline: 'उत्तम काम. विश्वासार्ह सेवा. योग्य दर.',
      mediaCaptionTitle: 'प्लंबिंग इंस्टॉलेशन, बिल्डिंग कॉन्ट्रॅक्ट्स आणि कोर कटिंग',
      mediaCaptionSub: 'अंबरनाथ, महाराष्ट्र',
      hoursTag: '२४ तास सेवा',
      trustHighlights: [
        { value: '5.0 / 5', label: 'गुगल रेटिंग (२८८ अभिप्राय)', mono: true },
        { value: '२४/७', label: 'सेवा उपलब्ध', mono: false },
        { value: 'संपूर्ण कामे', label: 'प्लंबिंग आणि सिव्हिल सेवा', mono: false },
        { value: 'सर्व प्रोजेक्ट्स', label: 'निवासी आणि व्यावसायिक कामे', mono: false },
      ],
    },
    about: {
      kicker: '०१. कंपनी माहिती · अंबरनाथ',
      heading: 'KC PLUMBING WORKS बद्दल',
      p1: 'KC PLUMBING WORKS अंबरनाथ आणि आसपासच्या परिसरात व्यावसायिक प्लंबिंग आणि सिव्हिल सेवा प्रदान करते. आम्ही निवासी आणि व्यावसायिक प्रकल्पांसाठी सर्व प्रकारचे प्लंबिंग इंस्टॉलेशन, दुरुस्ती कामे, सिव्हिल सेवा, कोर कटिंग आणि संपूर्ण इमारतीच्या प्लंबिंगची कामे करतो.',
      p2: 'आमचे लक्ष उत्तम कारागिरी, वेळेवर व विश्वासार्ह सेवा, अचूक काम आणि स्पर्धात्मक दरांवर आहे. तुम्हाला लहानशी प्लंबिंग दुरुस्ती हवी असेल किंवा मोठ्या इमारतीचे संपूर्ण प्लंबिंग काम, KC PLUMBING WORKS मदतीसाठी सदैव तयार आहे.',
      tagline: 'उत्तम काम. विश्वासार्ह सेवा. योग्य दर.',
      location: 'वडवली सेक्शन, अंबरनाथ, महाराष्ट्र ४२१५०१',
      howWeWork: 'आमची कार्यपद्धती',
      highlights: [
        'व्यावसायिक व स्वच्छ कारागिरी',
        'गुणवत्ता-केंद्रित सेवा',
        'स्पर्धात्मक आणि योग्य दर',
        'निवासी व व्यावसायिक प्रकल्पांसाठी उपाय',
        'विश्वासार्ह ग्राहक सहाय्य',
        '२४ तास सेवा उपलब्धता',
      ],
    },
    services: {
      kicker: '०२. आमच्या क्षमता · प्लंबिंग आणि सिव्हिल कामे',
      heading: 'आमच्या प्लंबिंग, सिव्हिल आणि कोर कटिंग सेवा',
      subtitle:
        'घरगुती दुरुस्ती, व्यावसायिक आस्थापने, भूमिगत पाइपलाइन, संपूर्ण बिल्डिंग कॉन्ट्रॅक्ट्स आणि कोर कटिंगसाठी अचूक कामे.',
      tabAll: 'सर्व सेवा (२४)',
      tabPlumbing: 'प्लंबिंग सेवा (१४)',
      tabCivil: 'सिव्हिल आणि कोर कटिंग (१०)',
      plumbingKicker: 'विभाग अ · १४ विशेष प्लंबिंग सेवा',
      plumbingHeading: 'प्लंबिंग सेवा',
      plumbingDesc:
        'गळती दुरुस्ती, बाथरूम व किचन प्लंबिंग आणि ओव्हरहेड टाकी जोडणीपासून ते भूमिगत पाइपलाइन आणि संपूर्ण बिल्डिंग प्लंबिंग कॉन्ट्रॅक्ट्सपर्यंत.',
      civilKicker: 'विभाग ब · कोर कटिंग सेवांसह',
      civilHeading: 'सिव्हिल आणि बांधकाम सेवा',
      civilDesc:
        'काँक्रीट भिंती व स्लॅब कोर कटिंग, प्लंबिंगशी संबंधित सिव्हिल कामे, पाइपलाइन सपोर्ट आणि निवासी व व्यावसायिक सिव्हिल कामे.',
      keySpecialty: 'मुख्य वैशिष्ट्य',
      enquireNow: 'चौकशी करा',
      items: {
        'all-plumbing-work': {
          title: 'सर्व प्रकारची प्लंबिंग कामे',
          description:
            'अंबरनाथमधील घरे, दुकाने, कार्यालये आणि इमारतींसाठी संपूर्ण प्लंबिंग कामे.',
        },
        'complete-building-contracts': {
          title: 'संपूर्ण बिल्डिंग प्लंबिंग कॉन्ट्रॅक्ट्स',
          description:
            'नवीन निवासी, व्यावसायिक आणि बहुमजली इमारतींसाठी सुरुवातीपासून शेवटपर्यंत प्लंबिंग कॉन्ट्रॅक्ट.',
        },
        'residential-plumbing': {
          title: 'निवासी प्लंबिंग (Residential)',
          description:
            'फ्लॅट्स, बंगले आणि घरांसाठी विश्वासार्ह प्लंबिंग इंस्टॉलेशन, नूतनीकरण आणि दुरुस्ती.',
        },
        'commercial-plumbing': {
          title: 'व्यावसायिक प्लंबिंग (Commercial)',
          description:
            'शॉपिंग कॉम्प्लेक्स, ऑफिसेस आणि दुकानांसाठी पाणीपुरवठा व ड्रेनेज पाइपलाइन व्यवस्था.',
        },
        'bathroom-kitchen-plumbing': {
          title: 'बाथरूम आणि किचन प्लंबिंग',
          description:
            'कन्सील्ड पाइपिंग, सॅनिटरी फिटिंग पॉइंट्स, नळ जोडणी आणि किचन ड्रेनेज लाइन.',
        },
        'water-pipeline-installation': {
          title: 'पाणी पाइपलाइन इंस्टॉलेशन',
          description:
            'अंतर्गत आणि बाह्य पाणीपुरवठा पाइपलाइनची अचूक मांडणी आणि फिटिंग.',
        },
        'underground-pipeline-work': {
          title: 'भूमिगत पाइपलाइन कामे',
          description:
            'योग्य उतारासह मजबूत भूमिगत पाणीपुरवठा आणि ड्रेनेज पाइपलाइन टाकणे.',
        },
        'overhead-water-tank': {
          title: 'ओव्हरहेड पाण्याच्या टाकीची जोडणी',
          description:
            'टाकीचे इनलेट, आउटलेट, व्हॉल्व्ह मॅनिफोल्ड, ओव्हरफ्लो आणि रायझर डिस्ट्रिब्युशन कामे.',
        },
        'pipe-fitting-replacement': {
          title: 'पाइप फिटिंग आणि बदलणे',
          description:
            'खराब झालेले, गंजलेले किंवा गळणारे जुने पाइप बदलून नवीन अचूक फिटिंग करणे.',
        },
        'water-leakage-repair': {
          title: 'पाणी गळती दुरुस्ती',
          description:
            'पाइप जॉइंट्सची गळती, ओलावा आणि कन्सील्ड लाइनमधील बिघाडाची तात्काळ दुरुस्ती.',
        },
        'drainage-sewage-systems': {
          title: 'ड्रेनेज आणि सांडपाणी व्यवस्था',
          description:
            'योग्य उतार आणि चेंबर कनेक्शनसह सांडपाणी व पावसाच्या पाण्याची ड्रेनेज लाइन.',
        },
        'plumbing-maintenance-repairs': {
          title: 'प्लंबिंग देखभाल आणि दुरुस्ती',
          description:
            'निवासी आणि व्यावसायिक ठिकाणांसाठी २४ तास दुरुस्ती व नियमित प्लंबिंग देखभाल.',
        },
        'new-construction-plumbing': {
          title: 'नवीन बांधकाम प्लंबिंग',
          description:
            'बांधकामाच्या प्रत्येक टप्प्यानुसार स्लॅबपासून फिनिशिंगपर्यंतचे प्लंबिंग नियोजन व काम.',
        },
        'plumbing-renovation-work': {
          title: 'प्लंबिंग नूतनीकरण कामे',
          description:
            'जुने बाथरूम, स्वयंपाकघर, फ्लॅट आणि दुकानांसाठी पाइपलाइन नूतनीकरण.',
        },
        'core-cutting-services': {
          title: 'कोर कटिंग सेवा (Core Cutting)',
          description:
            'बांधकाम प्रकल्प, बिल्डिंग कॉन्ट्रॅक्ट आणि पाइपलाइनसाठी विशेष कोर कटिंग सेवा.',
        },
        'concrete-wall-core-cutting': {
          title: 'काँक्रीट भिंत कोर कटिंग',
          description:
            'प्लंबिंग पाइप आणि सर्व्हिस लाइनसाठी काँक्रीट भिंतींमध्ये स्वच्छ गोलाकार होल पाडणे.',
        },
        'slab-core-cutting': {
          title: 'स्लॅब कोर कटिंग',
          description:
            'उभ्या प्लंबिंग रायझर व ड्रेनेज पाइपसाठी मजल्याच्या स्लॅबमध्ये अचूक कोर कटिंग.',
        },
        'all-civil-works': {
          title: 'सर्व प्रकारची सिव्हिल कामे',
          description:
            'अंबरनाथमध्ये बांधकाम, प्लास्टरिंग, फ्लोअरिंग तयारी आणि इतर सामान्य सिव्हिल कामे.',
        },
        'plumbing-related-civil': {
          title: 'प्लंबिंगशी संबंधित सिव्हिल कामे',
          description:
            'भिंती खोदणे (चॅनेलिंग), पाइप झाकणे, चेंबर बांधकाम आणि प्लंबिंगनंतरचे स्वच्छ फिनिशिंग.',
        },
        'pipeline-installation-support': {
          title: 'पाइपलाइन इंस्टॉलेशन सिव्हिल सपोर्ट',
          description:
            'बाह्य पाइपलाइनसाठी चर खोदणे, बेडिंग आणि सुरक्षित बुजवणीची कामे.',
        },
        'building-renovation-work': {
          title: 'इमारत नूतनीकरण सिव्हिल कामे',
          description:
            'नूतनीकरणादरम्यान सिव्हिल बदल, वॉटरप्रूफिंग तयारी आणि दुरुस्ती कामे.',
        },
        'civil-repair-maintenance': {
          title: 'सिव्हिल दुरुस्ती आणि देखभाल',
          description:
            'खराब प्लास्टर, वीटकाम, बाथरूम संकन स्लॅब आणि ड्रेनेज चेंबरची टिकाऊ दुरुस्ती.',
        },
        'residential-civil-work': {
          title: 'निवासी सिव्हिल कामे',
          description:
            'घरातील सिव्हिल बदल, बाथरूम बांधकाम तयारी आणि घरगुती दुरुस्ती कामे.',
        },
        'commercial-civil-work': {
          title: 'व्यावसायिक सिव्हिल कामे',
          description:
            'दुकाने, कार्यालये आणि व्यावसायिक इमारतींसाठी उपयुक्त सिव्हिल कॉन्ट्रॅक्टिंग सपोर्ट.',
        },
      },
    },
    buildingContracts: {
      kicker: '०३. मोठे प्रकल्प कॉन्ट्रॅक्टिंग',
      heading: 'संपूर्ण बिल्डिंग प्लंबिंग कॉन्ट्रॅक्ट्स – नियोजनापासून पूर्णत्वापर्यंत',
      description:
        'KC PLUMBING WORKS नवीन बांधकाम आणि विद्यमान इमारतींसाठी संपूर्ण प्लंबिंगची कामे करते. आम्ही निवासी आणि व्यावसायिक प्रकल्पांसाठी उत्तम कारागिरी आणि स्पर्धात्मक दरात पाइपलाइन व प्लंबिंग सोल्यूशन्स देतो.',
      mediaLabel: 'निवासी आणि व्यावसायिक कॉन्ट्रॅक्ट्स',
      mediaSub: 'बहुमजली प्लंबिंग आणि रायझर कामे',
      categoriesTitle: 'प्रकल्प प्रकार',
      categories: [
        'निवासी इमारती (Residential)',
        'व्यावसायिक इमारती (Commercial)',
        'अपार्टमेंट इमारती',
        'बहुमजली इमारती (Multi-Storey)',
        'नवीन बांधकाम प्रकल्प',
        'नूतनीकरण प्रकल्प (Renovation)',
      ],
      scopeTitle: 'कॉन्ट्रॅक्ट कामाची व्याप्ती',
      scope: [
        'संपूर्ण इमारतीचे प्लंबिंग काम',
        'पाणीपुरवठा प्रणाली',
        'ड्रेनेज आणि सांडपाणी पाइपलाइन',
        'अंतर्गत आणि बाह्य प्लंबिंग',
        'बाथरूम आणि किचन जोडणी',
        'बहुमजली प्लंबिंग इंस्टॉलेशन',
      ],
      cta: 'इमारतीचा प्रकल्प आहे का? प्रकल्प कोटेशन मिळवा',
    },
    coreCutting: {
      kicker: '०४. विशेष सेवा · काँक्रीट भिंत व स्लॅब कोर कटिंग',
      heading: 'व्यावसायिक कोर कटिंग सेवा',
      description:
        'तुमच्या बांधकाम किंवा प्लंबिंग प्रकल्पासाठी कोर कटिंग सेवा हवी आहे का? KC PLUMBING WORKS प्रकल्पाच्या गरजेनुसार अचूक काँक्रीट भिंत व स्लॅब कोर कटिंग सेवा पुरवते.',
      highlights: [
        'कोर कटिंगसाठी चौकशी',
        'इमारत प्रकल्पांच्या गरजा',
        'प्लंबिंग पाइपलाइन ओपनिंगसाठी कामे',
        'निवासी व व्यावसायिक प्रकल्प चौकशी',
      ],
      cta: 'कोर कटिंगबद्दल चौकशी करा',
      mediaTitle: 'निवासी व व्यावसायिक कोर कटिंग सपोर्ट',
      mediaSub: 'भिंत व स्लॅब पाइपलाइन ओपनिंग',
    },
    workflow: {
      kicker: '०५. आमची कार्यपद्धती · पारदर्शक प्रक्रिया',
      heading: 'संपर्कापासून काम पूर्ण होईपर्यंतची आमची टप्प्याटप्प्याने प्रक्रिया',
      subtitle:
        'अंबरनाथमधील घरमालक, व्यावसायिक आणि बिल्डर्सना कामाचा प्रत्येक टप्पा स्पष्ट समजावा यासाठी सोपी व पारदर्शक कार्यपद्धती.',
      ctaText: 'तुमच्या दुरुस्ती, कोर कटिंग किंवा बिल्डिंग प्रकल्पाबाबत चर्चा करायची आहे का?',
      ctaButton: 'पहिली पायरी: सल्ला व कोटेशन बुक करा',
      steps: [
        {
          stepNumber: '०१',
          title: 'प्राथमिक चर्चा आणि चौकशी',
          subtitle: 'कॉल, व्हॉट्सॲप किंवा ऑनलाइन फॉर्म',
          description:
            'अंबरनाथ किंवा आसपासच्या परिसरातील तुमचे प्लंबिंग, कोर कटिंग किंवा बिल्डिंग प्रकल्पाचे काम व ठिकाण आमच्याशी शेअर करा.',
          outcome: '२४ तास तत्काळ प्रतिसाद',
        },
        {
          stepNumber: '०२',
          title: 'साइट तपासणी आणि स्पष्ट कोटेशन',
          subtitle: 'कामाची पाहणी आणि योग्य दर',
          description:
            'आम्ही कामाची जागा, पाइपलाइन किंवा मजल्यांची पाहणी करून काम सुरू करण्यापूर्वी पारदर्शक व स्पर्धात्मक कोटेशन देतो.',
          outcome: 'स्पष्ट काम व खर्चाची माहिती',
        },
        {
          stepNumber: '०३',
          title: 'कुशल कारागिरी व अंमलबजावणी',
          subtitle: 'प्लंबिंग, सिव्हिल आणि कोर कटिंग',
          description:
            'आमची टीम अचूक अलाइनमेंट, योग्य उतार आणि कमीत कमी अडथळ्यासह प्लंबिंग, कोर कटिंग किंवा सिव्हिल काम पूर्ण करते.',
          outcome: 'वेळेवर आणि दर्जेदार काम',
        },
        {
          stepNumber: '०४',
          title: 'तपासणी आणि स्वच्छ हस्तांतरण',
          subtitle: 'गळती तपासणी व सिव्हिल फिनिशिंग',
          description:
            'पाण्याचा दाब, ड्रेनेज प्रवाह आणि जॉइंट्सची तपासणी करून आवश्यक सिव्हिल फिनिशिंगसह जागा स्वच्छ सुपूर्द करतो.',
          outcome: 'खात्रीशीर काम व पुढील सहकार्य',
        },
      ],
    },
    whyChoose: {
      kicker: '०६. विश्वास आणि गुणवत्ता',
      heading: 'तुमच्या प्रकल्पाला दर्जेदार कामाची गरज आहे',
      subtitle:
        'आम्ही व्यावसायिक कारागिरी आणि योग्य किमतीत विश्वासार्ह प्लंबिंग व सिव्हिल सेवा देण्यावर भर देतो.',
      items: [
        {
          title: '5.0 गुगल रेटिंग (२८८ अभिप्राय)',
          description: '२८८ ग्राहकांच्या अभिप्रायानुसार ५ पैकी ५.० रेटिंग.',
        },
        {
          title: 'उत्तम कारागिरी',
          description: 'अचूक पाइप फिटिंग, स्वच्छ फिनिशिंग आणि टिकाऊ काम.',
        },
        {
          title: 'व्यावसायिक प्लंबिंग व सिव्हिल सेवा',
          description: 'प्लंबिंग, सिव्हिल काम आणि कोर कटिंग एकाच टीमकडून.',
        },
        {
          title: 'स्पर्धात्मक आणि परवडणारे दर',
          description: 'तुमच्या कामाच्या स्वरूपानुसार योग्य व पारदर्शक कोटेशन.',
        },
        {
          title: 'निवासी व व्यावसायिक प्रकल्प',
          description: 'घरे, दुकाने आणि मोठ्या व्यावसायिक आस्थापनांसाठी सक्षम.',
        },
        {
          title: 'संपूर्ण बिल्डिंग प्लंबिंग कॉन्ट्रॅक्ट्स',
          description: 'नियोजनापासून पूर्णत्वापर्यंत इमारतीची संपूर्ण प्लंबिंग कामे.',
        },
        {
          title: '२४/७ सेवा उपलब्धता',
          description: 'तात्काळ प्लंबिंग दुरुस्ती आणि साइट मदतीसाठी २४ तास उपलब्ध.',
        },
        {
          title: 'ग्राहक समाधान',
          description: 'सभ्य वर्तन, स्पष्ट संवाद आणि विश्वासार्ह सेवा.',
        },
      ],
    },
    reviews: {
      kicker: '०७. ग्राहकांचे अनुभव',
      heading: 'गुगल ग्राहक अभिप्राय',
      subtitle: 'KC PLUMBING WORKS, अंबरनाथ · गुगल बिझनेस प्रोफाइल अभिप्राय',
      totalReviewsLabel: 'एकूण अभिप्राय',
      viewAllBtn: 'सर्व गुगल अभिप्राय पहा',
      googleReviewLabel: 'गुगल अभिप्राय',
    },
    faq: {
      kicker: '०८. सामान्य प्रश्न',
      heading: 'नेहमी विचारले जाणारे प्रश्न',
      subtitle:
        'अंबरनाथमधील सेवा क्षेत्र, काम बुक करण्याची प्रक्रिया आणि प्लंबिंग, कोर कटिंग व बिल्डिंग प्रकल्पांच्या वेळापत्रकाबद्दल महत्त्वाची माहिती.',
      immediateTitle: 'त्वरित उत्तर हवे आहे का?',
      immediateDesc:
        'तातडीच्या दुरुस्तीसाठी किंवा साइट भेटीसाठी KC PLUMBING WORKS (२४ तास खुले) शी थेट संपर्क साधा.',
      sendEnquiry: 'चौकशी पाठवा',
      items: [
        {
          id: 'faq-service-areas',
          topic: 'सेवा क्षेत्र',
          question: 'KC PLUMBING WORKS कोणत्या भागांत सेवा देते?',
          answer:
            'आमचे मुख्य कार्यालय वडवली सेक्शन, अंबरनाथ (महाराष्ट्र ४२१५०१) येथे आहे. आम्ही अंबरनाथ पूर्व व पश्चिम भागांत निवासी, व्यावसायिक आणि इमारतींची कामे करतो. चौकशीनुसार आसपासच्या परिसरातील बिल्डिंग कॉन्ट्रॅक्ट्स, सिव्हिल व कोर कटिंग कामेही स्वीकारतो.',
        },
        {
          id: 'faq-availability',
          topic: 'सेवा क्षेत्र',
          question: 'तातडीच्या प्लंबिंग दुरुस्तीसाठी २४ तास सेवा उपलब्ध आहे का?',
          answer:
            'होय. तातडीची प्लंबिंग दुरुस्ती, पाणी गळती आणि साइट मदतीसाठी KC PLUMBING WORKS २४ तास सुरू असते. तुम्ही कधीही +91 92718 43435 वर कॉल किंवा व्हॉट्सॲप करू शकता.',
        },
        {
          id: 'faq-booking-process',
          topic: 'बुकिंग प्रक्रिया',
          question: 'प्लंबिंग सेवा, कोर कटिंग किंवा साइट भेट कशी बुक करावी?',
          answer:
            '+91 92718 43435 वर कॉल करा, व्हॉट्सॲपवर मेसेज करा किंवा वेबसाइटवरील जनरल सर्व्हिस एन्क्वायरी फॉर्म भरा. मोठ्या इमारत किंवा सिव्हिल कॉन्ट्रॅक्टसाठी बिल्डिंग आणि सिव्हिल प्रोजेक्ट फॉर्म वापरा.',
        },
        {
          id: 'faq-quotations',
          topic: 'बुकिंग प्रक्रिया',
          question: 'काम सुरू करण्यापूर्वी कोटेशन कसे दिले जाते?',
          answer:
            'तुम्ही कामाचा तपशील दिल्यानंतर—किंवा प्लंबिंग, सिव्हिल अथवा कोर कटिंगच्या जागेची पाहणी केल्यानंतर—आम्ही कामाची व्याप्ती व साहित्य ठरवून काम सुरू करण्यापूर्वीच स्पष्ट व योग्य दराचे कोटेशन देतो.',
        },
        {
          id: 'faq-project-timelines',
          topic: 'प्रकल्प कालावधी',
          question: 'संपूर्ण बिल्डिंग प्लंबिंग कॉन्ट्रॅक्टचा कालावधी कसा ठरवला जातो?',
          answer:
            'प्रकल्पाचा कालावधी इमारतीचा प्रकार, मजल्यांची संख्या आणि नवीन बांधकाम किंवा नूतनीकरण यावर अवलंबून असतो. आम्ही रफ-इन, रायझर लाइन, कोर कटिंग आणि फिनिशिंग टप्पे तुमच्या सिव्हिल कामाच्या वेळापत्रकानुसार नियोजित करतो.',
        },
        {
          id: 'faq-single-team',
          topic: 'प्रकल्प कालावधी',
          question: 'प्लंबिंग, कोर कटिंग आणि सिव्हिल कामे एकत्र करता येतात का?',
          answer:
            'होय. आम्ही सर्व प्रकारची प्लंबिंग कामे, काँक्रीट भिंत व स्लॅब कोर कटिंग आणि प्लंबिंगशी संबंधित सिव्हिल कामे एकाच टीमद्वारे करत असल्याने वेगवेगळ्या कॉन्ट्रॅक्टर्समुळे होणारा विलंब टळतो.',
        },
      ],
    },
    gallery: {
      kicker: '०९. कामाची व क्षमतेची झलक',
      heading: 'प्रकल्प आणि सेवा गॅलरी',
      subtitle:
        'आमच्या प्लंबिंग इंस्टॉलेशन, कोर कटिंग, सिव्हिल काम आणि बिल्डिंग पाइपलाइन सेवांची प्रातिनिधिक उदाहरणे पहा. खालील चित्रे ही कामाच्या स्वरूपाची प्रातिनिधिक उदाहरणे म्हणून स्पष्टपणे नमूद केली आहेत.',
      categories: {
        All: 'सर्व',
        'Plumbing Installation': 'प्लंबिंग इंस्टॉलेशन',
        'Bathroom Plumbing': 'बाथरूम प्लंबिंग',
        'Building Plumbing': 'बिल्डिंग प्लंबिंग',
        'Civil Work': 'सिव्हिल काम',
        'Core Cutting': 'कोर कटिंग',
        'Pipeline Installation': 'पाइपलाइन काम',
        'Completed Projects': 'पूर्ण झालेले प्रकल्प',
      },
      showcaseCaption: 'सेवा झलक · प्रातिनिधिक काम उदाहरण',
      emptyTitle: 'पूर्ण झालेल्या कामांची प्रत्यक्ष छायाचित्रे',
      emptyDesc:
        'आम्ही कोणतीही प्रातिनिधिक किंवा स्टॉक छायाचित्रे KC PLUMBING WORKS चे प्रत्यक्ष पूर्ण झालेले प्रकल्प म्हणून दाखवत नाही. अंबरनाथमधील प्रत्यक्ष पूर्ण झालेल्या कामांचे संदर्भ पाहण्यासाठी कृपया कॉल किंवा चौकशीदरम्यान विचारणा करा.',
      requestRefs: 'प्रकल्प संदर्भ विचारा',
      viewShowcase: 'सेवा झलक पहा',
      items: {
        'gal-1': { title: 'मल्टी-लाइन प्लंबिंग मॅनिफोल्ड आणि व्हॉल्व्ह असेंब्ली' },
        'gal-2': { title: 'कन्सील्ड बाथरूम डायव्हर्टर आणि भिंत पाइपिंग' },
        'gal-3': { title: 'बहुमजली इमारत व्हर्टिकल प्लंबिंग रायझर' },
        'gal-4': { title: 'भूमिगत पाइपलाइन चर आणि तपासणी चेंबर' },
        'gal-5': { title: 'काँक्रीट भिंत कोर कटिंग काम' },
        'gal-6': { title: 'ओव्हरहेड पाण्याची टाकी डिस्ट्रिब्युशन मॅनिफोल्ड' },
      },
    },
    serviceAreas: {
      kicker: '१०. सेवा क्षेत्र आणि पत्ता',
      heading: 'अंबरनाथ आणि आसपासच्या परिसरात सेवा',
      subtitle:
        'मुख्य पत्ता: वडवली सेक्शन, अंबरनाथ, महाराष्ट्र ४२१५०१. प्लंबिंग सेवा, कोर कटिंग आणि बिल्डिंग कॉन्ट्रॅक्टसाठी २४ तास सज्ज.',
      workingHours: '२४ तास खुले',
      getDirections: 'दिशा पहा (Directions)',
      openMaps: 'गुगल मॅप्समध्ये उघडा',
      areas: [
        {
          name: 'वडवली सेक्शन, अंबरनाथ',
          badge: 'मुख्य कार्यालय',
          description: 'मुख्य केंद्र: वडवली सेक्शन, अंबरनाथ, महाराष्ट्र ४२१५०१.',
        },
        {
          name: 'अंबरनाथ पूर्व आणि अंबरनाथ पश्चिम',
          badge: 'मुख्य सेवा क्षेत्र',
          description:
            'संपूर्ण अंबरनाथमध्ये २४ तास निवासी, व्यावसायिक व इमारतींची प्लंबिंग सेवा.',
        },
        {
          name: 'जवळपासचा परिसर',
          badge: 'विनंतीनुसार उपलब्ध',
          description:
            'जवळच्या भागातील बिल्डिंग कॉन्ट्रॅक्ट, सिव्हिल काम व कोर कटिंगसाठी संपर्क करा.',
        },
      ],
    },
    contact: {
      kicker: '११. चौकशी आणि संपर्क',
      heading: 'सेवेसाठी कॉल करा किंवा प्रकल्प कोटेशन मागवा',
      subtitle:
        'दुरुस्ती, कोर कटिंग किंवा घरगुती प्लंबिंगसाठी सामान्य सेवा चौकशी निवडा, किंवा मोठ्या इमारत कामांसाठी बिल्डिंग आणि सिव्हिल प्रकल्प फॉर्म वापरा.',
      tabGeneral: 'सामान्य सेवा चौकशी',
      tabProject: 'बिल्डिंग आणि सिव्हिल प्रकल्प चौकशी',
      autoOpenWhatsApp: 'फॉर्म सबमिट केल्यानंतर तपशिलासह व्हॉट्सॲप चॅट आपोआप उघडा',
      whatsappReadyNote:
        'तुमच्या चौकशीचा स्रोत आणि संदर्भ क्रमांकासह व्हॉट्सॲप संदेश तयार आहे:',
      openWhatsAppNow: 'आता व्हॉट्सॲप चॅट उघडा',
      general: {
        nameLabel: 'ग्राहकाचे नाव',
        namePlaceholder: 'तुमचे पूर्ण नाव',
        mobileLabel: 'मोबाईल क्रमांक',
        serviceLabel: 'आवश्यक सेवा',
        locationLabel: 'ठिकाण (Location)',
        locationPlaceholder: 'उदा. वडवली सेक्शन, अंबरनाथ',
        descLabel: 'कामाचा तपशील',
        descPlaceholder: 'प्लंबिंग, सिव्हिल किंवा कोर कटिंग कामाची माहिती लिहा...',
        submit: 'चौकशी पाठवा',
        submitting: 'पाठवत आहे...',
        whatsappFollowUp: 'हा तपशील व्हॉट्सॲपवर देखील पाठवा',
        errName: 'कृपया तुमचे नाव लिहा.',
        errPhone: 'कृपया वैध १०-अंकी मोबाईल क्रमांक टाका.',
        errLocation: 'कृपया अंबरनाथ किंवा जवळचे ठिकाण लिहा.',
        errDesc: 'कृपया कामाचा थोडक्यात तपशील लिहा.',
        errNetwork:
          'नेटवर्क त्रुटी आली. कृपया थेट +91 92718 43435 वर कॉल करा.',
      },
      project: {
        nameLabel: 'नाव / कंपनीचे नाव',
        namePlaceholder: 'तुमचे नाव किंवा बिल्डर / फर्मचे नाव',
        contactLabel: 'संपर्क क्रमांक',
        locationLabel: 'प्रकल्पाचे ठिकाण',
        locationPlaceholder: 'साइटचा परिसर / शहर',
        typeLabel: 'प्रकल्पाचा प्रकार',
        floorsLabel: 'मजल्यांची संख्या',
        floorsPlaceholder: 'उदा. G+7',
        stageLabel: 'नवीन बांधकाम की नूतनीकरण',
        stageNew: 'नवीन बांधकाम',
        stageRenovation: 'नूतनीकरण (Renovation)',
        servicesLabel: 'आवश्यक सेवा',
        descLabel: 'प्रकल्पाचा तपशील',
        descPlaceholder:
          'अंदाजे कालावधी, प्लंबिंग/सिव्हिल/कोर कटिंग कामाची व्याप्ती आणि साइटची सद्यस्थिती लिहा...',
        submit: 'प्रकल्प कोटेशनची विनंती करा',
        submitting: 'पाठवत आहे...',
        whatsappFollowUp: 'प्रकल्प तपशील व्हॉट्सॲपवर देखील पाठवा',
        errName: 'कृपया तुमचे नाव किंवा कंपनीचे नाव लिहा.',
        errPhone: 'कृपया वैध १०-अंकी संपर्क क्रमांक टाका.',
        errLocation: 'कृपया प्रकल्पाचे ठिकाण लिहा.',
        errFloors: 'कृपया मजल्यांची संख्या लिहा.',
        errServices: 'कृपया किमान एक आवश्यक सेवा निवडा.',
        errDesc: 'कृपया प्रकल्पाचा तपशील लिहा.',
        errNetwork:
          'नेटवर्क त्रुटी आली. कृपया थेट +91 92718 43435 वर कॉल करा.',
        projectTypes: [
          'निवासी इमारत (Residential Building)',
          'व्यावसायिक इमारत (Commercial Building)',
          'अपार्टमेंट इमारत',
          'बहुमजली इमारत',
          'बंगला / व्हिला',
          'इतर इमारत प्रकल्प',
        ],
        serviceOptions: [
          'संपूर्ण इमारतीचे प्लंबिंग काम',
          'पाणीपुरवठा प्रणाली',
          'ड्रेनेज आणि सांडपाणी पाइपलाइन',
          'बाथरूम आणि किचन जोडणी',
          'कोर कटिंग सेवा',
          'सिव्हिल आणि नूतनीकरण कामे',
        ],
      },
      info: {
        kicker: 'थेट संपर्क तपशील',
        description: 'उत्तम कारागिरीसाठी ओळखले जाणारे व्यावसायिक प्लंबिंग व सिव्हिल सेवा पुरवठादार.',
        addressLabel: 'पत्ता',
        addressValue: 'वडवली सेक्शन, अंबरनाथ, महाराष्ट्र ४२१५०१, भारत',
        phoneLabel: 'फोन',
        hoursLabel: 'कामाची वेळ',
        hoursValue: '२४ तास खुले',
        callNow: 'कॉल करा',
        whatsapp: 'व्हॉट्सॲप',
        directions: 'दिशा पहा',
      },
    },
    footer: {
      description:
        'उत्तम कारागिरीसाठी ओळखले जाणारे व्यावसायिक प्लंबिंग व सिव्हिल सेवा पुरवठादार. अंबरनाथमधील निवासी, व्यावसायिक व इमारत बांधकाम प्रकल्पांसाठी सेवा.',
      navTitle: 'नेव्हिगेशन',
      officeTitle: 'कार्यालय आणि वेळ',
      whatsappSupport: 'व्हॉट्सॲप मदत · २४ तास खुले',
      rights: 'सर्व हक्क राखीव.',
      region: 'प्लंबिंग आणि सिव्हिल सेवा · अंबरनाथ, महाराष्ट्र ४२१५०१',
    },
    floating: {
      whatsappAria: 'KC PLUMBING WORKS सोबत व्हॉट्सॲपवर चॅट करा',
      callAria: 'KC PLUMBING WORKS ला आता कॉल करा',
    },
  },
};
