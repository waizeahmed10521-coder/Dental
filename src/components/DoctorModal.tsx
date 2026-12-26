import { useEffect } from 'react';
import { ArrowRight, Calendar, GraduationCap, Languages, X } from 'lucide-react';
import { DoctorProfile } from '../types/clinic';
import { ClinicImage } from './ClinicImage';

interface DoctorModalProps {
  doctor: DoctorProfile | null;
  onClose: () => void;
  onBookWithDoctor: (doctorId: string) => void;
}

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function DoctorModal({ doctor, onClose, onBookWithDoctor }: DoctorModalProps) {
  useEffect(() => {
    if (!doctor) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [doctor, onClose]);

  if (!doctor) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#03045e]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doctor-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close doctor profile"
          className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 text-[#03045e] hover:bg-[#caf0f8] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:col-span-5 bg-[#caf0f8] min-h-[260px] md:min-h-full">
          <ClinicImage
            src={doctor.image}
            alt={`Portrait of ${doctor.name}`}
            fallbackLabel={doctor.name}
            kind="portrait"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#0077b6] mb-1 tabular-nums">
              {doctor.credentials} · {doctor.experienceYears} years experience
            </p>
            <h3
              id="doctor-modal-title"
              className="font-display text-2xl font-bold text-[#03045e]"
            >
              {doctor.name}
            </h3>
            <p className="text-sm font-medium text-[#0077b6] mb-4">{doctor.role}</p>

            <p className="text-sm text-[#4b607a] leading-relaxed mb-6">
              {doctor.fullBio}
            </p>

            <div className="space-y-4 pt-4 border-t border-[#03045e]/10 text-sm">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-4 h-4 text-[#0077b6] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#03045e] mb-1">Education &amp; Training</p>
                  <ul className="space-y-1 text-[#4b607a]">
                    {doctor.education.map((edu) => (
                      <li key={edu}>{edu}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Languages className="w-4 h-4 text-[#0077b6] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#03045e] mb-0.5">Languages Spoken</p>
                  <p className="text-[#4b607a]">{doctor.languages.join(', ')}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#0077b6] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#03045e] mb-0.5">Clinic Days</p>
                  <p className="text-[#4b607a]">
                    {doctor.workingDays.map((d) => WEEKDAY_NAMES[d]).join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#03045e]/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-medium text-[#0e1c36] tabular-nums">
              {doctor.nextAvailableLabel}
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookWithDoctor(doctor.id);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0077b6] hover:bg-[#03045e] rounded-lg transition-colors cursor-pointer"
            >
              Book with {doctor.name.split(' ').slice(0, 2).join(' ')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
