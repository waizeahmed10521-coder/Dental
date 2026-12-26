import {
  DentalService,
  DoctorProfile,
  FeeScheduleItem,
  PatientReview,
  TreatmentPackage,
  AppointmentPriority,
} from '../types/clinic';

export const CLINIC_IMAGES = {
  heroStudio: '/src/assets/images/hero_dental_studio_1798264080058.jpg',
  digitalSuite: '/src/assets/images/service_digital_suite_1798264086208.jpg',
  doctorRossi: '/src/assets/images/doctor_elena_rossi_1798264084255.jpg',
  doctorChen: '/src/assets/images/doctor_marcus_chen_1798264084218.jpg',
  doctorOkafor: '/src/assets/images/doctor_amara_okafor_1798264084462.jpg',
  doctorMorales: '/src/assets/images/doctor_david_alvarez_1798264085549.jpg',
};

export const CLINIC_INFO = {
  name: 'Clearwater Dental',
  phone: '(503) 555-0194',
  emergencyPhone: '(503) 555-0199',
  email: 'care@clearwaterdental.example',
  address: '420 Harborview Avenue, Suite 210',
  cityStateZip: 'Portland, OR 97209',
  hours: [
    { days: 'Mon – Thu', time: '7:30 AM – 7:00 PM' },
    { days: 'Friday', time: '8:00 AM – 5:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 3:00 PM' },
    { days: 'Sunday', time: 'Emergency on-call only' },
  ],
};

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'preventive-exam',
    index: '01',
    title: 'Comprehensive Exam & 3D Imaging',
    category: 'Preventive',
    durationMinutes: 60,
    priceFrom: 145,
    memberPriceFrom: 0,
    summary:
      'Low-radiation digital X-rays, intraoral HD photography, oral cancer screening, and gentle ultrasonic cleaning with clear home-care guidance.',
    highlights: [
      'Same-visit digital cavity detection',
      'Periodontal pocket health mapping',
      'Warm water guided biofilm polishing',
    ],
    recommendedDoctorId: 'dr-morales',
  },
  {
    id: 'porcelain-veneers',
    index: '02',
    title: 'Smile Design & Porcelain Veneers',
    category: 'Cosmetic',
    durationMinutes: 90,
    priceFrom: 1150,
    memberPriceFrom: 980,
    summary:
      'Hand-layered ceramic veneers calibrated to your natural facial proportions, allowing you to preview a mock-up smile before any tooth prep.',
    highlights: [
      'Digital trial smile preview included',
      'Ultra-thin stain-resistant ceramic',
      'Natural translucency color matching',
    ],
    recommendedDoctorId: 'dr-rossi',
  },
  {
    id: 'laser-whitening',
    index: '03',
    title: 'Clinical Teeth Whitening',
    category: 'Cosmetic',
    durationMinutes: 60,
    priceFrom: 390,
    memberPriceFrom: 295,
    summary:
      'In-office sensitivity-buffered whitening that brightens enamel by up to six shades in a single calm afternoon session.',
    highlights: [
      'Enamel-safe desensitizing serum',
      'Custom take-home touch-up trays',
      'Results visible immediately post-visit',
    ],
    recommendedDoctorId: 'dr-rossi',
  },
  {
    id: 'clear-aligners',
    index: '04',
    title: 'Clear Aligner Orthodontics',
    category: 'Orthodontics',
    durationMinutes: 45,
    priceFrom: 3400,
    memberPriceFrom: 2950,
    summary:
      'Discreet removable aligners mapped using 3D optical scans—no putty impressions—with remote check-ins every four weeks.',
    highlights: [
      'No-mess digital arch scanning',
      'Average 8–14 month treatment plan',
      'Custom post-treatment retainers included',
    ],
    recommendedDoctorId: 'dr-okafor',
  },
  {
    id: 'dental-implants',
    index: '05',
    title: 'Guided Dental Implants',
    category: 'Restorative',
    durationMinutes: 90,
    priceFrom: 2850,
    memberPriceFrom: 2450,
    summary:
      'Biocompatible titanium or zirconia implants placed via 3D computer-guided templates for precise alignment, reduced swelling, and rapid healing.',
    highlights: [
      'CBCT 3D bone density planning',
      'Comfort sedation options available',
      'Lifetime warranty on implant fixture',
    ],
    recommendedDoctorId: 'dr-chen',
  },
  {
    id: 'ceramic-crowns',
    index: '06',
    title: 'Same-Day Ceramic Crowns',
    category: 'Restorative',
    durationMinutes: 105,
    priceFrom: 1290,
    memberPriceFrom: 1090,
    summary:
      'Digital scans mill high-strength porcelain crowns right inside our studio, eliminating temporary plastic caps and second appointments.',
    highlights: [
      'Single-visit scan, mill, and bond',
      'Metal-free biocompatible porcelain',
      'Exact bite calibration before leaving',
    ],
    recommendedDoctorId: 'dr-chen',
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-rossi',
    name: 'Dr. Elena Rossi',
    credentials: 'DDS, AACD Member',
    role: 'Lead Cosmetic Dentist',
    specialty: 'Cosmetic',
    experienceYears: 14,
    image: CLINIC_IMAGES.doctorRossi,
    shortBio:
      'Specializes in natural-looking porcelain veneers, minimally invasive bonding, and full smile restorations.',
    fullBio:
      'Dr. Elena Rossi pairs conservative tooth preservation with fine ceramic artistry. Over 14 years in aesthetic dentistry, she has completed more than 1,200 smile designs using digital mock-ups so patients approve shape, shade, and comfort before treatment begins.',
    education: [
      'DDS, University of Washington School of Dentistry',
      'Post-Doctoral Fellowship in Aesthetic Dentistry, UCLA',
    ],
    languages: ['English', 'Italian', 'Spanish'],
    workingDays: [1, 2, 3, 4, 5],
    nextAvailableLabel: 'Tomorrow, 10:30 AM',
    acceptsNewPatients: true,
  },
  {
    id: 'dr-chen',
    name: 'Dr. Marcus Chen',
    credentials: 'DMD, MS',
    role: 'Implant & Oral Surgery Director',
    specialty: 'Implants & Oral Surgery',
    experienceYears: 16,
    image: CLINIC_IMAGES.doctorChen,
    shortBio:
      'Focuses on 3D computer-guided implants, wisdom tooth extraction, and complex crown reconstruction.',
    fullBio:
      'Trained as both a prosthodontist and surgical implant specialist, Dr. Marcus Chen plans every restoration from final crown back to bone foundation. His guided minimally invasive technique shortens recovery time and delivers durable, lifelike chewing function.',
    education: [
      'DMD, Harvard School of Dental Medicine',
      'MS in Oral & Maxillofacial Implantology, UCSF',
    ],
    languages: ['English', 'Mandarin'],
    workingDays: [1, 2, 3, 4, 6],
    nextAvailableLabel: 'Next open: Thu, 1:15 PM',
    acceptsNewPatients: true,
  },
  {
    id: 'dr-okafor',
    name: 'Dr. Amara Okafor',
    credentials: 'DDS, MS Ortho',
    role: 'Orthodontics Specialist',
    specialty: 'Orthodontics',
    experienceYears: 11,
    image: CLINIC_IMAGES.doctorOkafor,
    shortBio:
      'Designs bite-balancing clear aligner plans and interceptive orthodontics for teens and adults.',
    fullBio:
      'Dr. Amara Okafor combines digital airway analysis with precise tooth movement to fix crowding, crossbites, and jaw tension without bulky metal appliances. Patients value her clear timeline milestones and calm chairside communication.',
    education: [
      'DDS, Columbia University College of Dental Medicine',
      'MS in Orthodontics, University of Michigan',
    ],
    languages: ['English', 'French'],
    workingDays: [1, 3, 4, 5, 6],
    nextAvailableLabel: 'Tomorrow, 2:00 PM',
    acceptsNewPatients: true,
  },
  {
    id: 'dr-morales',
    name: 'Dr. Alejandro Morales',
    credentials: 'DDS',
    role: 'Restorative & Family Dentist',
    specialty: 'Preventive',
    experienceYears: 19,
    image: CLINIC_IMAGES.doctorMorales,
    shortBio:
      'Known for anxiety-free routine checkups, gum health stabilization, and long-term family care.',
    fullBio:
      'Dr. Alejandro Morales has cared for multi-generational families for nearly two decades. He specializes in gentle preventive care, early enamel remineralization, and unhurried appointments tailored for patients who feel nervous about dental visits.',
    education: [
      'DDS, Oregon Health & Science University',
      'Certified in Moderate Conscious Sedation, DOCS',
    ],
    languages: ['English', 'Spanish'],
    workingDays: [1, 2, 3, 4, 5, 6],
    nextAvailableLabel: 'Today, 4:30 PM',
    acceptsNewPatients: true,
  },
];

export const TREATMENT_PACKAGES: TreatmentPackage[] = [
  {
    id: 'new-patient-essential',
    name: 'New Patient Essential',
    subtitle: 'Complete baseline exam & gentle cleaning',
    audience: 'Ideal for first-time visits & annual checkups',
    price: 189,
    memberPrice: 0,
    billingLabel: 'single visit',
    savingsNote: 'Save $95 vs. itemized fees',
    includes: [
      '60-minute doctor consultation & oral exam',
      'Full digital low-dose X-rays & 3D scan',
      'Ultrasonic guided cleaning & polish',
      'Written treatment & insurance breakdown',
    ],
    serviceId: 'preventive-exam',
  },
  {
    id: 'signature-bright',
    name: 'Signature Bright Smile',
    subtitle: 'Deep clean + clinical whitening + trays',
    audience: 'Most requested before weddings & milestones',
    price: 549,
    memberPrice: 419,
    billingLabel: 'complete package',
    savingsNote: 'Save $165 vs. itemized fees',
    featured: true,
    includes: [
      'Everything in New Patient Essential',
      'In-office sensitivity-free laser whitening',
      'Custom-fitted take-home touch-up trays',
      'Remineralizing enamel gloss treatment',
      '6-month shade check follow-up included',
    ],
    serviceId: 'laser-whitening',
  },
  {
    id: 'annual-care-plan',
    name: 'Clearwater Care Plan',
    subtitle: 'No-insurance preventive membership',
    audience: 'Built for individuals & families without PPOs',
    price: 348,
    memberPrice: 299,
    billingLabel: 'per year ($29/mo)',
    savingsNote: '15–20% off all restorative & cosmetic work',
    includes: [
      'Two comprehensive exams & cleanings yearly',
      'All annual digital X-rays & screenings',
      'Unlimited urgent problem-focused exams',
      '15% savings on crowns, veneers & aligners',
    ],
    serviceId: 'preventive-exam',
  },
];

export const FEE_SCHEDULE: FeeScheduleItem[] = [
  {
    id: 'fee-1',
    treatment: 'Comprehensive Oral Exam',
    category: 'Preventive',
    duration: '45 min',
    standardPrice: 95,
    memberPrice: 0,
    insuranceCoverageNote: '100% covered by most PPOs',
  },
  {
    id: 'fee-2',
    treatment: 'Adult Ultrasonic Cleaning',
    category: 'Preventive',
    duration: '45 min',
    standardPrice: 145,
    memberPrice: 0,
    insuranceCoverageNote: '100% twice annually',
  },
  {
    id: 'fee-3',
    treatment: 'Emergency Problem Exam + X-Ray',
    category: 'Preventive',
    duration: '30 min',
    standardPrice: 110,
    memberPrice: 0,
    insuranceCoverageNote: 'Typically 80–100% covered',
  },
  {
    id: 'fee-4',
    treatment: 'In-Office Laser Whitening',
    category: 'Cosmetic',
    duration: '60 min',
    standardPrice: 390,
    memberPrice: 295,
    insuranceCoverageNote: 'HSA / FSA eligible',
  },
  {
    id: 'fee-5',
    treatment: 'Composite Cosmetic Bonding (per tooth)',
    category: 'Cosmetic',
    duration: '45 min',
    standardPrice: 420,
    memberPrice: 355,
    insuranceCoverageNote: 'Partial if fracture repair',
  },
  {
    id: 'fee-6',
    treatment: 'Hand-Layered Porcelain Veneer',
    category: 'Cosmetic',
    duration: '90 min',
    standardPrice: 1150,
    memberPrice: 980,
    insuranceCoverageNote: '0% (12-mo 0% APR financing)',
  },
  {
    id: 'fee-7',
    treatment: 'Tooth-Colored Composite Filling',
    category: 'Restorative',
    duration: '45 min',
    standardPrice: 245,
    memberPrice: 195,
    insuranceCoverageNote: 'Typically 80% covered',
  },
  {
    id: 'fee-8',
    treatment: 'Same-Day Ceramic Crown',
    category: 'Restorative',
    duration: '105 min',
    standardPrice: 1290,
    memberPrice: 1090,
    insuranceCoverageNote: 'Typically 50% covered',
  },
  {
    id: 'fee-9',
    treatment: 'Guided Titanium Implant (fixture + crown)',
    category: 'Restorative',
    duration: '90 min',
    standardPrice: 2850,
    memberPrice: 2450,
    insuranceCoverageNote: 'Up to 50% + HSA/FSA',
  },
  {
    id: 'fee-10',
    treatment: 'Clear Aligner Full Arch Plan',
    category: 'Orthodontics',
    duration: '8–14 mo',
    standardPrice: 3400,
    memberPrice: 2950,
    insuranceCoverageNote: 'Up to $2,000 lifetime benefit',
  },
];

export const INITIAL_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    patientName: 'Hannah Gallagher',
    treatment: 'Clear Aligner Orthodontics',
    category: 'Orthodontics',
    doctorName: 'Dr. Amara Okafor',
    rating: 5,
    date: 'November 2026',
    quote:
      'I delayed straightening my lower teeth for a decade because I hated the idea of metal braces. Dr. Okafor mapped my entire scan in ten minutes and walked me through each month.',
    outcome: 'Closed crowding in 11 months with zero missed workdays.',
    verified: true,
  },
  {
    id: 'rev-2',
    patientName: 'Tomasz Zielinski',
    treatment: 'Same-Day Ceramic Crown',
    category: 'Restorative',
    doctorName: 'Dr. Marcus Chen',
    rating: 5,
    date: 'October 2026',
    quote:
      'Cracked a molar on a Thursday evening and booked an urgent slot online for Friday morning. Watching the permanent crown get milled on-site saved me a second visit entirely.',
    outcome: 'Permanent porcelain crown fitted in under two hours.',
    verified: true,
  },
  {
    id: 'rev-3',
    patientName: 'Priya Subramanian',
    treatment: 'New Patient Essential',
    category: 'Preventive',
    doctorName: 'Dr. Alejandro Morales',
    rating: 5,
    date: 'December 2026',
    quote:
      'I used to feel genuinely anxious before every dental appointment. Dr. Morales explained every step before touching anything and showed me my HD X-rays on the screen.',
    outcome: 'Zero anxiety visits and stabilized gum health in two cleanings.',
    verified: true,
  },
  {
    id: 'rev-4',
    patientName: 'Claire Bennett',
    treatment: 'Smile Design & Porcelain Veneers',
    category: 'Cosmetic',
    doctorName: 'Dr. Elena Rossi',
    rating: 5,
    date: 'September 2026',
    quote:
      'What convinced me was trying on the temporary smile preview first. My friends noticed I looked rested and happy, yet nobody guessed I had four veneers placed.',
    outcome: 'Four ultra-thin veneers matching natural enamel shade.',
    verified: true,
  },
  {
    id: 'rev-5',
    patientName: 'Devon Brooks',
    treatment: 'Clinical Teeth Whitening',
    category: 'Cosmetic',
    doctorName: 'Dr. Elena Rossi',
    rating: 5,
    date: 'October 2026',
    quote:
      'Past whitening kits left my teeth aching for days. The buffered treatment here took one hour and gave me clean, even brightness without a single zinger afterward.',
    outcome: 'Noticeably brighter shade with zero post-visit sensitivity.',
    verified: true,
  },
  {
    id: 'rev-6',
    patientName: 'Nadia Al-Mansoor',
    treatment: 'Guided Dental Implants',
    category: 'Restorative',
    doctorName: 'Dr. Marcus Chen',
    rating: 5,
    date: 'August 2026',
    quote:
      'The itemized price quote matched my final bill to the exact dollar. Healing after my guided implant placement was dramatically easier than I ever expected.',
    outcome: 'Full chewing comfort restored with exact transparent billing.',
    verified: true,
  },
];

export const APPOINTMENT_PRIORITIES: {
  id: AppointmentPriority;
  label: string;
  timing: string;
  description: string;
}[] = [
  {
    id: 'new-patient',
    label: 'New Patient Consultation',
    timing: 'Next-day openings',
    description: 'Comprehensive exam, 3D imaging, and personalized roadmap.',
  },
  {
    id: 'routine',
    label: 'Routine Checkup & Cleaning',
    timing: 'Flexible weekdays',
    description: 'Six-month maintenance, biofilm polish, and enamel review.',
  },
  {
    id: 'urgent',
    label: 'Urgent Same-Day Care',
    timing: 'Priority held slots',
    description: 'Chipped tooth, swelling, lost filling, or sudden toothache.',
  },
  {
    id: 'evening-weekend',
    label: 'Evening & Saturday Slots',
    timing: 'After 5 PM or Sat',
    description: 'Extended hours designed around busy work and school schedules.',
  },
];

export const TIME_SLOT_GROUPS = [
  { label: 'Morning', slots: ['08:00 AM', '09:30 AM', '10:30 AM', '11:30 AM'] },
  { label: 'Afternoon', slots: ['01:15 PM', '02:30 PM', '03:45 PM', '04:30 PM'] },
  { label: 'Evening', slots: ['05:30 PM', '06:15 PM'] },
];

export const INSURANCE_PROVIDERS = [
  'Paying Self-Pay / Care Plan',
  'Delta Dental PPO',
  'MetLife Dental',
  'Cigna DPPO',
  'Aetna PPO',
  'Guardian Dental',
  'BlueCross BlueShield',
  'Other Insurance Provider',
];
