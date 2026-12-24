export interface AboutTabItem {
  id: 'school' | 'vision' | 'philosophy' | 'why';
  label: string;
  heading: string;
  body: string[];
  points: string[];
}

export interface AcademicProgram {
  id: string;
  index: string;
  title: string;
  range: string;
  accent: 'royal' | 'sky' | 'orange' | 'gold' | 'purple';
  summary: string;
  highlights: string[];
  note?: string;
}

export interface InnovationItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accent: 'royal' | 'sky' | 'orange' | 'gold' | 'purple';
  description: string;
  tag: string;
  note?: string;
}

export interface FacilityItem {
  id: string;
  index: string;
  title: string;
  category: string;
  accent: 'royal' | 'sky' | 'orange' | 'yellow' | 'purple' | 'emerald';
  description: string;
  details: string[];
  schematic: 'smart' | 'science' | 'computer' | 'library' | 'sports' | 'robotics' | 'arts';
  availabilityNote?: string;
}

export interface StudentLifeItem {
  id: string;
  index: string;
  title: string;
  accent: 'royal' | 'sky' | 'orange' | 'gold' | 'purple';
  description: string;
  archiveUrl: string;
  archiveLabel: string;
}

export type GalleryCategory =
  | 'All'
  | 'Campus'
  | 'Classrooms'
  | 'Events'
  | 'Activities'
  | 'Sports'
  | 'Celebrations';

export interface GalleryCardItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  description: string;
  gradient: string;
  archiveUrl: string;
  archiveLabel: string;
  isVideo?: boolean;
}

export const WHATSAPP_MESSAGE =
  'Hello APSJC! I would like to enquire about admissions at Aryan Public School & Junior College. Please share more information.';

export const WHATSAPP_URL = `https://wa.me/919922238466?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/424882049_1463756460842856_4832870415161051059_n_0fc95e2d.jpg';

export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Aryan+Public+School+and+Junior+College+Narhe+Pune+411041&output=embed';

export const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Aryan+Public+School+and+Junior+College+Bhumkar+Nagar+Chowk+Narhe+Pune+411041';

export const SCHOOL_INFO = {
  shortName: 'APSJC',
  fullName: 'Aryan Public School & Junior College',
  motto: 'The Way Of Revolution',
  locationShort: 'Narhe, Pune',
  addressLine1: 'Uttekar Nagar, Bhumkar Nagar Chowk',
  addressLine2: 'Near Silver Birch Hospital, Narhe, Pune',
  addressLine3: 'Maharashtra — 411041',
  phonePrimary: '+91 99222 38466',
  phoneSecondary: '+91 92716 62396',
  email: 'aryanpublicschool@gmail.com',
  timings: '08:00 AM – 02:00 PM',
  officeHours: 'Office hours until 04:00 PM',
  references: {
    officialProfile: 'https://aryan-public-school-and-junior-college.e-visitingcard.com/',
    ezyschoolingPhotos: 'https://ezyschooling.com/school/aryan-public-school-narhe-pune/photos',
    admissionSchoolGallery:
      'https://admissionschool.com/schools/aryan-public-school-narhe-pune/gallery',
    icbseProfile: 'https://www.icbse.com/schools/aryan-public-school-and-jr-college-3oy822',
    youtubeChannel: 'https://www.youtube.com/channel/UCZUlikw0ESgUtVPn00zoYnA',
  },
};

export const ABOUT_TABS: AboutTabItem[] = [
  {
    id: 'school',
    label: 'Our School',
    heading: 'A welcoming campus in Narhe, Pune built for holistic growth.',
    body: [
      'Aryan Public School & Junior College (APSJC) serves families in Narhe, Pune — situated near Bhumkar Nagar Chowk and Silver Birch Hospital. Our co-educational campus brings together Pre-Primary, Primary, Secondary, and Junior College learners in one cohesive environment.',
      'Guided by the motto "The Way Of Revolution", APSJC combines structured foundational academics with smart classroom tools, laboratories, library reading, sports, and community celebrations.',
    ],
    points: [
      'Nursery through Class 10 & Junior College',
      'Science, Commerce & Arts pathways listed',
      'Accessible Narhe location with bus transport',
      'Regular school hours: 08:00 AM – 02:00 PM',
    ],
  },
  {
    id: 'vision',
    label: 'Vision & Mission',
    heading: 'Nurturing curious thinkers, grounded character, and future-ready learners.',
    body: [
      'Our vision is to cultivate an inspiring learning community where every student gains conceptual clarity, creative confidence, and strong moral values.',
      'Through attentive teaching, structured digital integration, and co-curricular discovery, our mission is to prepare students thoughtfully for higher education and responsible citizenship.',
    ],
    points: [
      'Clarity before memorization in every subject',
      'Equal emphasis on academics, ethics, and wellness',
      'Encouraging independent inquiry and expression',
      'Partnering openly with parents and families',
    ],
  },
  {
    id: 'philosophy',
    label: 'Our Philosophy',
    heading: 'Education begins with curiosity and matures into purpose.',
    body: [
      'We believe meaningful schooling balances discipline with encouragement. When classrooms welcome questions, practical experiments, and creative projects, learners develop genuine ownership over their growth.',
      'From early phonics in Pre-Primary to focused stream study in Junior College, each stage builds intentionally on the confidence earned in the previous one.',
    ],
    points: [
      'Student-centred pacing & visual explanation',
      'Daily habits of reading, reflection, and teamwork',
      'Safe, enclosed campus fostering focused study',
      'Balanced calendar of learning, sport, and culture',
    ],
  },
  {
    id: 'why',
    label: 'Why Choose APSJC?',
    heading: 'Thoughtful continuity from early years through Junior College.',
    body: [
      'Families choose APSJC for its warm campus culture, smart learning infrastructure, dedicated laboratories, and enrichment programmes such as Abacus, Vedic Mathematics, Phonics, and Olympiad guidance.',
      'Verified campus details, current academic-year curriculum specifics, and admission schedules are always shared directly by the school Admissions Office — no guesswork.',
    ],
    points: [
      'Smart classrooms & dedicated computer lab',
      'Science labs & quiet reading library',
      'Abacus, Vedic Maths, Phonics & Olympiad focus',
      'Direct parent communication & medical room',
    ],
  },
];

export const PRINCIPALS_DESK = {
  eyebrow: "Principal's Desk",
  heading: 'A Warm Welcome to Every Learner & Family.',
  paragraphs: [
    'At Aryan Public School & Junior College, we believe true education shapes both sharp minds and compassionate character. Guided by our motto, "The Way Of Revolution", our campus is dedicated to nurturing curiosity, confidence, and disciplined thinking from the earliest years through Junior College.',
    'Every child arrives with unique strengths and questions. Through attentive teaching, smart classroom learning, laboratories, sports, and active partnership with parents, we strive to create a safe, joyful environment where students discover their potential and step forward prepared for tomorrow.',
  ],
  signOffTitle: 'Office of the Principal',
  signOffSubtitle: 'Head of the Institution · Aryan Public School & Junior College',
  locationNote: 'Narhe, Pune · Official portrait & signed message published by school office',
  placeholderLabel: 'Portrait Placeholder',
  placeholderHint: 'Official Head of Institution photograph to be uploaded',
};

export interface TransportZone {
  id: string;
  label: string;
  area: string;
  distance: string;
  timingNote: string;
}

export const TRANSPORT_ZONES: TransportZone[] = [
  {
    id: 'narhe-core',
    label: 'Zone A · Immediate Campus Vicinity',
    area: 'Uttekar Nagar, Bhumkar Nagar Chowk & Silver Birch Hospital Road',
    distance: 'Up to 2–3 km',
    timingNote: 'Morning arrival prior to 08:00 AM assembly',
  },
  {
    id: 'narhe-surround',
    label: 'Zone B · Narhe & Neighbouring Corridors',
    area: 'Surrounding Narhe residential pockets & connecting main roads',
    distance: '3–6 km',
    timingNote: 'Exact pickup points confirmed by Transport Desk',
  },
  {
    id: 'extended-pune',
    label: 'Zone C · Extended Nearby Localities',
    area: 'Adjacent South-West Pune corridors subject to bus seat availability',
    distance: '6+ km',
    timingNote: 'Confirm active stop & fee circular with office',
  },
];


export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'pre-primary',
    index: '01',
    title: 'Pre-Primary',
    range: 'Nursery · LKG · UKG',
    accent: 'orange',
    summary:
      'A gentle, joyful launchpad focused on phonics, storytelling, sensory play, and foundational numeracy in a secure ground-floor setting.',
    highlights: ['Phonics & Early Language', 'Number Readiness', 'Music, Art & Guided Play'],
  },
  {
    id: 'primary',
    index: '02',
    title: 'Primary',
    range: 'Classes 1 to 5',
    accent: 'sky',
    summary:
      'Strong literacy, mathematics, environmental curiosity, and disciplined study habits supported by visual smart-board lessons.',
    highlights: ['Reading & Expression', 'Abacus & Vedic Maths', 'Foundational Science & Computing'],
  },
  {
    id: 'secondary',
    index: '03',
    title: 'Secondary',
    range: 'Classes 6 to 10',
    accent: 'royal',
    summary:
      'Deeper conceptual mastery across core sciences, mathematics, languages, and digital literacy paired with exam confidence.',
    highlights: ['Laboratory Practicals', 'Olympiad & Scholarship Prep', 'Structured Board Readiness'],
    note: 'Contact the Admissions Office to confirm current academic-year board & curriculum details.',
  },
  {
    id: 'junior-college',
    index: '04',
    title: 'Junior College',
    range: 'Science · Commerce · Arts',
    accent: 'purple',
    summary:
      'Higher secondary pathways listed across Science, Commerce, and Arts preparing students for university and professional pursuits.',
    highlights: ['Science Stream', 'Commerce Stream', 'Arts Stream'],
    note: 'Current-year subject combinations & seat availability are confirmed by APSJC Admissions.',
  },
  {
    id: 'methodology',
    index: '05',
    title: 'Teaching Methodology',
    range: 'Visual & Structured',
    accent: 'gold',
    summary:
      'Blending clear teacher-led explanation with digital e-learning panels, practical observation, and interactive discussion.',
    highlights: ['Concept-First Instruction', 'Smart E-Learning Visuals', 'Regular Feedback & Guidance'],
  },
  {
    id: 'academic-activities',
    index: '06',
    title: 'Academic Activities',
    range: 'Enrichment Calendar',
    accent: 'royal',
    summary:
      'Competitions, reading exercises, science projects, and foundation challenges turning daily lessons into active discovery.',
    highlights: ['Science & Math Projects', 'Elocution & Assemblies', 'Scholarship Workshops'],
  },
];

export const INNOVATION_ITEMS: InnovationItem[] = [
  {
    id: 'smart-class',
    index: '01',
    title: 'Smart Classrooms',
    subtitle: 'Visual Learning',
    accent: 'royal',
    description:
      'Digital e-learning panels bring diagrams, animations, and structured lessons into everyday classroom discussions.',
    tag: 'Verified Facility',
  },
  {
    id: 'ai-computer',
    index: '02',
    title: 'AI & Computer Learning',
    subtitle: 'Digital Readiness',
    accent: 'purple',
    description:
      'Hands-on computer workstations and a Wi-Fi-enabled campus build essential computing fluency and modern digital literacy.',
    tag: 'Computer Lab',
  },
  {
    id: 'robotics',
    index: '03',
    title: 'Robotics',
    subtitle: 'Applied Making',
    accent: 'sky',
    description:
      'Hands-on inquiry exploring logical thinking, mechanics, and collaborative problem-solving projects.',
    tag: 'Enrichment Track',
    note: 'Confirm current-year robotics workshop schedule with Admissions.',
  },
  {
    id: 'space-science',
    index: '04',
    title: 'Space Science',
    subtitle: 'Cosmic Curiosity',
    accent: 'gold',
    description:
      'Astronomy and space-science project curiosity inspiring students to look beyond textbooks toward discovery.',
    tag: 'Project Learning',
    note: 'Confirm current-year club activities with Admissions.',
  },
  {
    id: 'experiments',
    index: '05',
    title: 'Science Experiments',
    subtitle: 'Hands-On Inquiry',
    accent: 'orange',
    description:
      'Supervised practical demonstrations and experiments strengthening observation and analytical reasoning.',
    tag: 'Science Lab',
  },
  {
    id: 'abacus-vedic',
    index: '06',
    title: 'Abacus & Vedic Mathematics',
    subtitle: 'Mental Agility',
    accent: 'royal',
    description:
      'Verified foundational enrichment programmes building speed, accuracy, number confidence, and sharp concentration.',
    tag: 'Verified Programme',
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'classrooms',
    index: '01',
    title: 'Classrooms',
    category: 'Smart Spaces',
    accent: 'royal',
    description:
      'Well-ventilated, daylight-filled classrooms equipped with smart e-learning tools across multi-storey academic floors.',
    details: [
      'Digital e-learning presentation panels',
      'Organized seating with clear sightlines',
      'Natural daylight & ventilation',
      'Wide academic floor corridors',
    ],
    schematic: 'smart',
  },
  {
    id: 'science-lab',
    index: '02',
    title: 'Science Laboratory',
    category: 'Practical Inquiry',
    accent: 'sky',
    description:
      'Dedicated laboratory setups supporting Physics, Chemistry, and Biology observation and hands-on practical sessions.',
    details: [
      'Supervised student experiment benches',
      'Core apparatus across science disciplines',
      'Organized demonstration space',
      'Focus on safe scientific habits',
    ],
    schematic: 'science',
  },
  {
    id: 'computer-lab',
    index: '03',
    title: 'Computer Laboratory',
    category: 'Technology',
    accent: 'purple',
    description:
      'Individual computer workstations paired with Wi-Fi campus connectivity supporting computing fundamentals and research.',
    details: [
      'Structured computer workstation clusters',
      'Guided digital literacy lessons',
      'Wi-Fi-enabled institutional campus',
      'Supports project research & modern tools',
    ],
    schematic: 'computer',
  },
  {
    id: 'library',
    index: '04',
    title: 'Library',
    category: 'Quiet Reading',
    accent: 'yellow',
    description:
      'A calm reading room offering reference volumes, textbooks, and literature to encourage deep focus and lifelong reading.',
    details: [
      'Curated reference & textbook collection',
      'Peaceful individual reading area',
      'Supports exam & project preparation',
      'Promotes consistent reading habits',
    ],
    schematic: 'library',
  },
  {
    id: 'sports',
    index: '05',
    title: 'Sports Facilities',
    category: 'Athletics',
    accent: 'orange',
    description:
      'Open outdoor play grounds and indoor activity spaces for assemblies, physical education, team play, and active breaks.',
    details: [
      'Outdoor ground for assemblies & games',
      'Indoor recreational activity zones',
      'Scheduled physical education sessions',
      'Teamwork, fitness & fair play',
    ],
    schematic: 'sports',
  },
  {
    id: 'transport',
    index: '06',
    title: 'School Transport',
    category: 'Commute',
    accent: 'emerald',
    description:
      'Organized school bus transportation services helping students commute conveniently across Narhe and nearby Pune localities.',
    details: [
      'Coordinated school bus routes',
      'Convenient pickup near Bhumkar Nagar Chowk',
      'Route details shared by Admissions Desk',
    ],
    schematic: 'robotics',
  },
  {
    id: 'safety',
    index: '07',
    title: 'Safety Facilities',
    category: 'Student Care',
    accent: 'purple',
    description:
      'Enclosed campus environment with controlled main-gate access, reception desk supervision, and an on-site medical first-aid room.',
    details: [
      'Manned main entrance & visitor reception',
      'Dedicated medical & first-aid room',
      'Enclosed campus perimeter',
      'Clear parent-office communication',
    ],
    schematic: 'arts',
  },
];

export const STUDENT_LIFE_ITEMS: StudentLifeItem[] = [
  {
    id: 'sports',
    index: '01',
    title: 'Sports',
    accent: 'orange',
    description:
      'Energetic outdoor games, drills, and indoor activities fostering fitness, grit, and spirited teamwork.',
    archiveUrl: SCHOOL_INFO.references.ezyschoolingPhotos,
    archiveLabel: 'View Photos',
  },
  {
    id: 'music-dance',
    index: '02',
    title: 'Music & Dance',
    accent: 'purple',
    description:
      'Annual gathering performances, rhythm sessions, and expressive stage showcases celebrating learner talent.',
    archiveUrl: SCHOOL_INFO.references.youtubeChannel,
    archiveLabel: 'Watch on YouTube',
  },
  {
    id: 'cultural',
    index: '03',
    title: 'Cultural Activities',
    accent: 'royal',
    description:
      'Traditional days, thematic programmes, and stage events building pride in heritage and creative expression.',
    archiveUrl: SCHOOL_INFO.references.youtubeChannel,
    archiveLabel: 'Watch Highlights',
  },
  {
    id: 'competitions',
    index: '04',
    title: 'Competitions',
    accent: 'gold',
    description:
      'Olympiads, scholarships, abacus challenges, and inter-class contests nurturing poise and sharp thinking.',
    archiveUrl: SCHOOL_INFO.references.officialProfile,
    archiveLabel: 'School Profile',
  },
  {
    id: 'celebrations',
    index: '05',
    title: 'Celebrations',
    accent: 'sky',
    description:
      'Republic Day assemblies, festival gatherings, and school milestones uniting students, faculty, and parents.',
    archiveUrl: SCHOOL_INFO.references.youtubeChannel,
    archiveLabel: 'Event Recordings',
  },
  {
    id: 'creative-learning',
    index: '06',
    title: 'Creative Learning',
    accent: 'orange',
    description:
      'Art projects, collaborative classroom displays, and science exhibitions turning imagination into tangible work.',
    archiveUrl: SCHOOL_INFO.references.admissionSchoolGallery,
    archiveLabel: 'Browse Gallery',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Campus',
  'Classrooms',
  'Events',
  'Activities',
  'Sports',
  'Celebrations',
];

export const GALLERY_ITEMS: GalleryCardItem[] = [
  {
    id: 'g-campus',
    title: 'APSJC Campus & Entrance',
    category: 'Campus',
    description: 'View authentic exterior and campus photographs hosted on Ezyschooling.',
    gradient: 'from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9]',
    archiveUrl: SCHOOL_INFO.references.ezyschoolingPhotos,
    archiveLabel: 'Open Ezyschooling Gallery',
  },
  {
    id: 'g-classrooms',
    title: 'Smart Classrooms & Desks',
    category: 'Classrooms',
    description: 'Explore verified classroom interiors and digital e-learning setup photographs.',
    gradient: 'from-[#0284C7] via-[#0EA5E9] to-[#38BDF8]',
    archiveUrl: SCHOOL_INFO.references.admissionSchoolGallery,
    archiveLabel: 'Open AdmissionSchool Gallery',
  },
  {
    id: 'g-events',
    title: 'Annual Gatherings & Stage Events',
    category: 'Events',
    description: 'Watch authentic school event recordings on the official APSJC YouTube channel.',
    gradient: 'from-[#521E4F] via-[#6D28D9] to-[#9333EA]',
    archiveUrl: SCHOOL_INFO.references.youtubeChannel,
    archiveLabel: 'Watch on Official YouTube',
    isVideo: true,
  },
  {
    id: 'g-activities',
    title: 'Student Projects & Activities',
    category: 'Activities',
    description: 'Discover Abacus, classroom engagement, and campus activity highlights.',
    gradient: 'from-[#EA580C] via-[#F97316] to-[#FBBF24]',
    archiveUrl: SCHOOL_INFO.references.officialProfile,
    archiveLabel: 'Open Official Profile',
  },
  {
    id: 'g-sports',
    title: 'Sports & Assembly Grounds',
    category: 'Sports',
    description: 'View verified campus play space and outdoor student activity snapshots.',
    gradient: 'from-[#1E3A8A] via-[#1D4ED8] to-[#F97316]',
    archiveUrl: SCHOOL_INFO.references.ezyschoolingPhotos,
    archiveLabel: 'Open Verified Photos',
  },
  {
    id: 'g-celebrations',
    title: 'Republic Day & School Celebrations',
    category: 'Celebrations',
    description: 'Stream school celebrations and milestone assemblies from the official channel.',
    gradient: 'from-[#B45309] via-[#D97706] to-[#FACC15]',
    archiveUrl: SCHOOL_INFO.references.youtubeChannel,
    archiveLabel: 'Watch Celebrations',
    isVideo: true,
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Initial Enquiry',
    detail: 'Connect on WhatsApp (+91 99222 38466) or complete the enquiry form on this page.',
  },
  {
    step: '02',
    title: 'Campus Visit',
    detail: 'Schedule a walkthrough of classrooms, labs, library, and safety facilities in Narhe.',
  },
  {
    step: '03',
    title: 'Programme Guidance',
    detail: 'Discuss Pre-Primary, Primary, Secondary, or Junior College stream availability directly with staff.',
  },
  {
    step: '04',
    title: 'Official Registration',
    detail: 'Complete documentation and confirmation directly through the APSJC Admissions Office.',
  },
];

export const PARENT_ANNOUNCEMENTS = [
  {
    title: 'Admission Enquiries Open',
    category: 'Admissions',
    detail:
      'Parents seeking information for Nursery through Junior College may contact the Admissions Desk directly via phone or WhatsApp during office hours.',
  },
  {
    title: 'Daily School & Office Schedule',
    category: 'Timings',
    detail:
      'Regular school hours run from 08:00 AM to 02:00 PM. Administrative office inquiries are supported until 04:00 PM.',
  },
  {
    title: 'Official Communication Notice',
    category: 'Important Notice',
    detail:
      'For verified fees, academic calendars, bus routes, and examination circulars, please rely exclusively on official notices issued by the APSJC office.',
  },
];

export type FaqCategory = 'All' | 'Admissions' | 'Timings' | 'Transport' | 'Curriculum';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Admissions',
  'Timings',
  'Transport',
  'Curriculum',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-adm-1',
    category: 'Admissions',
    question: 'How can parents begin the admission process at APSJC?',
    answer:
      'You can start by sending an enquiry on WhatsApp (+91 99222 38466) or submitting the Admission Enquiry Form on this website. Our Admissions Office will guide you on campus visit timings, seat availability, and required documentation.',
  },
  {
    id: 'faq-adm-2',
    category: 'Admissions',
    question: 'Where can I confirm fee details, eligibility, and admission dates?',
    answer:
      'Because fee structures and academic-year schedules are updated officially by the school, we share them directly through the APSJC Admissions Desk during office hours or over WhatsApp rather than listing estimates online.',
  },
  {
    id: 'faq-adm-3',
    category: 'Admissions',
    question: 'Which grade levels and streams are available for enquiry?',
    answer:
      'Aryan Public School & Junior College offers Pre-Primary (Nursery, LKG, UKG), Primary & Secondary schooling (Classes 1 to 10), and Junior College pathways listed across Science, Commerce, and Arts.',
  },
  {
    id: 'faq-timings-1',
    category: 'Timings',
    question: 'What are the regular school timings at APSJC?',
    answer:
      'Regular school hours are typically 08:00 AM to 02:00 PM. Parents are welcome to confirm grade-specific arrival and dispersal timings with the class coordinator or school office.',
  },
  {
    id: 'faq-timings-2',
    category: 'Timings',
    question: 'When is the administrative and admissions office open?',
    answer:
      'The school administrative office generally handles parent enquiries and campus visits until 04:00 PM. Calling +91 99222 38466 or messaging on WhatsApp before visiting helps ensure someone is ready to assist you.',
  },
  {
    id: 'faq-transport-1',
    category: 'Transport',
    question: 'Does APSJC provide school bus transportation?',
    answer:
      'Yes, organized school bus transport services are listed for students commuting across Narhe and nearby Pune localities near Bhumkar Nagar Chowk.',
  },
  {
    id: 'faq-transport-2',
    category: 'Transport',
    question: 'How do I check bus routes and pickup points for my locality?',
    answer:
      'Please contact the APSJC office directly at +91 99222 38466 or via WhatsApp with your area name to confirm current pickup stops, timings, and seat availability.',
  },
  {
    id: 'faq-curr-1',
    category: 'Curriculum',
    question: 'What curriculum and board pattern does the school follow?',
    answer:
      'Directory listings reference CBSE and State Board curricula across school and Junior College levels. For exact current academic-year board registration and subject combinations, please verify directly with the APSJC Admissions Office.',
  },
  {
    id: 'faq-curr-2',
    category: 'Curriculum',
    question: 'What enrichment programmes are offered alongside core subjects?',
    answer:
      'Students benefit from smart classroom e-learning, science and computer lab practicals, library reading, sports, cultural gatherings, and foundational enrichment such as Abacus, Vedic Mathematics, Phonics, and Olympiad preparation.',
  },
];

export interface CommunityStory {
  id: string;
  badge: string;
  title: string;
  quote: string;
  attribution: string;
  sourceLabel: string;
  sourceUrl: string;
  highlights: string[];
  accent: 'royal' | 'sky' | 'orange' | 'gold' | 'purple';
}

export const VERIFIED_RATING_NOTE = {
  score: '4.3 / 5',
  platforms: 'Justdial & SchoolScout',
  note: 'Public directory ratings reflect parent and community reviews. Named topper lists and individual alumni testimonials are shared directly through official school notice boards.',
};

export const COMMUNITY_STORIES: CommunityStory[] = [
  {
    id: 'story-faculty',
    badge: 'Parent Feedback Theme',
    title: 'Attentive Faculty & Steady Academic Progress',
    quote:
      'Parents and students across public review directories consistently highlight supportive, experienced teachers who track student progress closely through regular evaluations.',
    attribution: 'Verified Summary of Public Reviews',
    sourceLabel: 'Justdial Community Reviews',
    sourceUrl: 'https://www.justdial.com/',
    highlights: ['Regular student evaluations', 'Personalized teacher guidance', 'Focus on conceptual clarity'],
    accent: 'royal',
  },
  {
    id: 'story-campus',
    badge: 'Campus Highlight',
    title: 'Clean, Safe & Conducive Environment',
    quote:
      'Family reviews emphasize a well-maintained campus with controlled main-gate security, daylight-filled smart classrooms, and dedicated lab spaces that keep students focused.',
    attribution: 'Verified Summary of Public Reviews',
    sourceLabel: 'SchoolScout & Ezyschooling',
    sourceUrl: SCHOOL_INFO.references.ezyschoolingPhotos,
    highlights: ['Smart e-learning rooms', 'Controlled main entrance', 'Science & computer labs'],
    accent: 'sky',
  },
  {
    id: 'story-enrichment',
    badge: 'Academic Achievement Focus',
    title: 'Building Competitive Readiness Early',
    quote:
      'Alongside regular coursework, APSJC integrates Abacus, Vedic Mathematics, Phonics, and Olympiad and scholarship preparation to sharpen speed, reasoning, and exam poise.',
    attribution: 'Official Programme Profile',
    sourceLabel: 'Official APSJC Profile',
    sourceUrl: SCHOOL_INFO.references.officialProfile,
    highlights: ['Abacus & Vedic Maths', 'Olympiad & scholarship prep', 'Strong language phonics'],
    accent: 'orange',
  },
  {
    id: 'story-continuum',
    badge: 'Alumni & Senior Pathway',
    title: 'Holistic Growth Through Junior College',
    quote:
      'With continuity from Nursery through Class 10 and Junior College streams in Science, Commerce, and Arts, learners build academic discipline alongside cultural and sports expression.',
    attribution: 'Official School & Junior College Overview',
    sourceLabel: 'Official APSJC YouTube',
    sourceUrl: SCHOOL_INFO.references.youtubeChannel,
    highlights: ['Nursery to Class 10', 'Science · Commerce · Arts', 'Annual gatherings & sports'],
    accent: 'purple',
  },
  {
    id: 'story-share',
    badge: 'Alumni & Student Spotlight',
    title: 'Official Merit Lists & Alumni Stories',
    quote:
      'Individual topper names, board examination merit lists, and alumni achievements are verified and published directly by the APSJC office. Are you an alumnus or proud parent? Share your story with the school.',
    attribution: 'APSJC Verification Policy',
    sourceLabel: 'Submit via WhatsApp',
    sourceUrl: `https://wa.me/919922238466?text=${encodeURIComponent('Hello APSJC! I am a student/alumnus/parent and would like to share a verified achievement or testimonial for the school website.')}`,
    highlights: ['Zero fabricated testimonials', 'Verified office approval', 'Open to alumni & parents'],
    accent: 'gold',
  },
];


