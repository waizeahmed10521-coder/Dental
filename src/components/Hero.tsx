import { ArrowRight, CalendarClock, Clock, ShieldCheck, Stethoscope } from 'lucide-react';
import { APPOINTMENT_PRIORITIES, CLINIC_IMAGES } from '../data/clinicData';
import { AppointmentPriority } from '../types/clinic';
import { ClinicImage } from './ClinicImage';

interface HeroProps {
  onBookWithPriority: (priority?: AppointmentPriority) => void;
  savedAppointmentsCount: number;
  onOpenMyAppointments: () => void;
}

const PRIORITY_ICONS = {
  'new-patient': Stethoscope,
  routine: CalendarClock,
  urgent: ShieldCheck,
  'evening-weekend': Clock,
};

export function Hero({
  onBookWithPriority,
  savedAppointmentsCount,
  onOpenMyAppointments,
}: HeroProps) {
  return (
    <section id="top" className="bg-[#f7fbfd] pt-8 pb-16 lg:pt-12 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-column balanced split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <p className="text-sm font-medium text-[#0077b6] mb-4">
                Harborview Dental Clinic · Portland, Oregon
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#03045e] leading-[1.08] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Calm, transparent dentistry built around your schedule.
              </h1>

              <p className="text-base sm:text-lg text-[#4b607a] leading-relaxed max-w-xl mb-8">
                Four board-certified specialists providing preventive checkups, cosmetic
                veneers, clear aligners, and same-day ceramic crowns with upfront pricing
                and online appointment confirmation.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onBookWithPriority('new-patient')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0077b6] hover:bg-[#03045e] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Schedule a Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#pricing"
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#03045e] border-b border-[#00b4d8] hover:text-[#0077b6] transition-colors"
                >
                  View Prices &amp; Packages
                </a>
              </div>
            </div>

            {/* Quiet clinical proof line */}
            <div className="mt-10 pt-6 border-t border-[#03045e]/10 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4b607a] tabular-nums">
                <span>
                  <strong className="font-semibold text-[#03045e]">4.9 / 5</strong> from 640+ visits
                </span>
                <span aria-hidden="true" className="text-[#90e0ef]">
                  ·
                </span>
                <span>
                  <strong className="font-semibold text-[#03045e]">Mon–Sat</strong> extended hours
                </span>
                <span aria-hidden="true" className="text-[#90e0ef]">
                  ·
                </span>
                <span>Same-day urgent care</span>
              </div>

              {savedAppointmentsCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenMyAppointments}
                  className="text-sm font-semibold text-[#0077b6] hover:text-[#03045e] underline underline-offset-4 cursor-pointer tabular-nums"
                >
                  View my bookings ({savedAppointmentsCount})
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[460px] w-full rounded-2xl overflow-hidden bg-[#caf0f8]">
              <ClinicImage
                src={CLINIC_IMAGES.heroStudio}
                alt="Clearwater Dental sunlit architectural reception lounge with deep navy chairs and pale oak details"
                fallbackLabel="Clearwater Dental Reception & Consultation Lounge"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#03045e]/75 via-[#03045e]/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs font-medium text-[#caf0f8]">
                    420 Harborview Avenue, Suite 210
                  </p>
                  <p className="text-sm font-semibold">
                    Now accepting new adult &amp; family patients
                  </p>
                </div>
                <p className="text-xs font-medium text-[#90e0ef] tabular-nums">
                  (503) 555-0194
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Strategic Appointments Strip */}
        <div className="mt-10 pt-10 border-t border-[#03045e]/10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
            <h2 className="font-display text-lg font-semibold text-[#03045e]">
              Strategic appointments matched to your visit type
            </h2>
            <p className="text-sm text-[#4b607a]">
              Select a pathway below to jump straight into open times
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {APPOINTMENT_PRIORITIES.map((item) => {
              const Icon = PRIORITY_ICONS[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onBookWithPriority(item.id)}
                  className="group text-left bg-white hover:bg-[#caf0f8]/35 border border-[#03045e]/10 hover:border-[#0077b6]/40 rounded-xl p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#caf0f8]/70 text-[#0077b6] group-hover:bg-[#0077b6] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-medium text-[#0077b6]">
                        {item.timing}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#03045e] mb-1.5">
                      {item.label}
                    </h3>
                    <p className="text-sm text-[#4b607a] leading-snug">
                      {item.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03045e] group-hover:text-[#0077b6] transition-colors">
                    Choose time slot
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
