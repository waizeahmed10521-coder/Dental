import { CLINIC_INFO } from '../data/clinicData';

interface FooterProps {
  onBookClick: () => void;
  onOpenMyAppointments: () => void;
}

export function Footer({ onBookClick, onOpenMyAppointments }: FooterProps) {
  return (
    <footer className="bg-[#02033e] text-[#caf0f8]/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-3">
            <p className="font-display text-xl font-bold text-white">
              {CLINIC_INFO.name}
            </p>
            <p className="text-sm leading-relaxed text-[#caf0f8]/75 max-w-xs">
              Modern preventive, cosmetic, orthodontic, and implant dentistry in Portland’s
              Harborview district.
            </p>
            <p className="text-xs text-[#90e0ef] tabular-nums pt-1">
              Same-day urgent line: {CLINIC_INFO.emergencyPhone}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="font-semibold text-white mb-3">Clinic</p>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-white transition-colors">
                  Doctors
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Prices &amp; Packages
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Patient Reviews
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm tabular-nums">
            <p className="font-semibold text-white mb-3">Hours</p>
            {CLINIC_INFO.hours.map((row) => (
              <div key={row.days} className="flex justify-between gap-4 text-xs sm:text-sm">
                <span className="text-[#caf0f8]/70">{row.days}</span>
                <span className="text-white">{row.time}</span>
              </div>
            ))}
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-white mb-3">Visit Us</p>
            <p>{CLINIC_INFO.address}</p>
            <p>{CLINIC_INFO.cityStateZip}</p>
            <p className="tabular-nums text-white pt-1">{CLINIC_INFO.phone}</p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
              <button
                type="button"
                onClick={onBookClick}
                className="text-[#90e0ef] hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Book online
              </button>
              <button
                type="button"
                onClick={onOpenMyAppointments}
                className="text-[#90e0ef] hover:text-white underline underline-offset-4 cursor-pointer"
              >
                My bookings
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#caf0f8]/60">
          <p>© 2026 {CLINIC_INFO.name}. All rights reserved.</p>
          <p>HIPAA-compliant scheduling · All major PPO plans welcome</p>
        </div>
      </div>
    </footer>
  );
}
