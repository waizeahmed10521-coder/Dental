import { ArrowRight, Calendar } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';
import { DoctorProfile } from '../types/clinic';
import { ClinicImage } from './ClinicImage';

interface DoctorsSectionProps {
  onSelectDoctor: (doctor: DoctorProfile) => void;
  onBookWithDoctor: (doctorId: string) => void;
}

export function DoctorsSection({
  onSelectDoctor,
  onBookWithDoctor,
}: DoctorsSectionProps) {
  return (
    <section
      id="doctors"
      className="bg-[#f7fbfd] py-20 lg:py-28 border-t border-[#03045e]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0077b6] mb-2">
              Specialist Team
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#03045e] mb-3">
              Meet the doctors guiding your care
            </h2>
            <p className="text-base text-[#4b607a] leading-relaxed">
              You see the same specialist from consultation through follow-up. Our four
              doctors collaborate closely when preventive, cosmetic, and surgical plans overlap.
            </p>
          </div>
          <p className="text-sm text-[#4b607a] tabular-nums shrink-0">
            Combined experience:{' '}
            <strong className="font-semibold text-[#03045e]">60 years</strong>
          </p>
        </div>

        {/* 4-column responsive Doctor Profile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="group flex flex-col bg-white border border-[#03045e]/10 rounded-2xl overflow-hidden transition-colors hover:border-[#0077b6]/40"
            >
              <button
                type="button"
                onClick={() => onSelectDoctor(doctor)}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#caf0f8] text-left cursor-pointer"
                aria-label={`View full profile for ${doctor.name}`}
              >
                <ClinicImage
                  src={doctor.image}
                  alt={`Portrait of ${doctor.name}, ${doctor.role}`}
                  fallbackLabel={doctor.name}
                  kind="portrait"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#03045e]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-xs font-medium text-white">
                    View credentials &amp; bio
                  </span>
                </div>
              </button>

              <div className="flex-1 flex flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-[#4b607a] mb-1 tabular-nums">
                    {doctor.credentials} · {doctor.experienceYears} yrs exp.
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#03045e]">
                    {doctor.name}
                  </h3>
                  <p className="text-sm font-medium text-[#0077b6] mb-3">
                    {doctor.role}
                  </p>
                  <p className="text-sm text-[#4b607a] leading-relaxed mb-4">
                    {doctor.shortBio}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#03045e]/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#0e1c36] tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-[#0077b6] shrink-0" />
                    <span>{doctor.nextAvailableLabel}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectDoctor(doctor)}
                      className="text-xs font-semibold text-[#4b607a] hover:text-[#03045e] underline underline-offset-4 cursor-pointer"
                    >
                      Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookWithDoctor(doctor.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#03045e] hover:bg-[#0077b6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Visit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
