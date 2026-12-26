export type ServiceCategory = 'Preventive' | 'Cosmetic' | 'Restorative' | 'Orthodontics';

export interface DentalService {
  id: string;
  index: string;
  title: string;
  category: ServiceCategory;
  durationMinutes: number;
  priceFrom: number;
  memberPriceFrom: number;
  summary: string;
  highlights: string[];
  recommendedDoctorId: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  specialty: ServiceCategory | 'Implants & Oral Surgery';
  experienceYears: number;
  image: string;
  shortBio: string;
  fullBio: string;
  education: string[];
  languages: string[];
  workingDays: number[]; // 0 = Sun, 1 = Mon ... 6 = Sat
  nextAvailableLabel: string;
  acceptsNewPatients: boolean;
}

export interface TreatmentPackage {
  id: string;
  name: string;
  subtitle: string;
  audience: string;
  price: number;
  memberPrice: number;
  billingLabel: string;
  savingsNote?: string;
  featured?: boolean;
  includes: string[];
  serviceId: string;
}

export interface FeeScheduleItem {
  id: string;
  treatment: string;
  category: ServiceCategory;
  duration: string;
  standardPrice: number;
  memberPrice: number;
  insuranceCoverageNote: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  treatment: string;
  category: ServiceCategory;
  doctorName: string;
  rating: number;
  date: string;
  quote: string;
  outcome: string;
  verified: boolean;
}

export type AppointmentPriority =
  | 'routine'
  | 'new-patient'
  | 'urgent'
  | 'evening-weekend';

export interface AppointmentRecord {
  id: string;
  confirmationCode: string;
  serviceId: string;
  serviceTitle: string;
  packageName?: string;
  doctorId: string;
  doctorName: string;
  priority: AppointmentPriority;
  dateISO: string; // YYYY-MM-DD
  timeSlot: string; // e.g., "09:30 AM"
  estimatedPrice: number;
  durationMinutes: number;
  patientType: 'new' | 'returning';
  fullName: string;
  email: string;
  phone: string;
  insuranceProvider: string;
  notes: string;
  createdAtISO: string;
}

export interface BookingPrefill {
  serviceId?: string;
  packageId?: string;
  doctorId?: string;
  priority?: AppointmentPriority;
  preferredDateISO?: string;
}
