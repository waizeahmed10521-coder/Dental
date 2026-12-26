import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CLINIC_IMAGES, DENTAL_SERVICES } from '../data/clinicData';
import { ServiceCategory } from '../types/clinic';
import { ClinicImage } from './ClinicImage';

interface ServicesSectionProps {
  onBookService: (serviceId: string, doctorId: string) => void;
}

const CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Preventive',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
];

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((svc) => svc.category === activeCategory);

  return (
    <section id="services" className="bg-white py-20 lg:py-28 border-t border-[#03045e]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + segmented interactive category filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0077b6] mb-2">
              Clinical Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#03045e] mb-3">
              Complete dental care under one roof
            </h2>
            <p className="text-base text-[#4b607a] leading-relaxed">
              Every treatment suite combines low-dose 3D imaging, digital optical scans,
              and comfort-first pacing so appointments feel predictable and unhurried.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter dental services by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#caf0f8]/45 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#03045e] text-white'
                      : 'text-[#03045e]/80 hover:text-[#03045e] hover:bg-white/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric layout: Featured Digital Suite Panel + Service Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Featured Suite Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl overflow-hidden border border-[#03045e]/10 bg-[#f7fbfd]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#caf0f8]">
                <ClinicImage
                  src={CLINIC_IMAGES.digitalSuite}
                  alt="Clearwater Dental digital treatment suite with ergonomic white chair and 3D imaging display"
                  fallbackLabel="Digital 3D Imaging Treatment Suite"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-[#0077b6] mb-1.5">
                  On-Site Studio Technology
                </p>
                <h3 className="font-display text-lg font-semibold text-[#03045e] mb-2">
                  Digital scans replace messy putty molds
                </h3>
                <p className="text-sm text-[#4b607a] leading-relaxed mb-5">
                  We mill ceramic crowns in-house and share live high-definition tooth
                  scans right beside the chair, so you always understand what we see.
                </p>
                <div className="pt-4 border-t border-[#03045e]/10 grid grid-cols-2 gap-4 text-sm tabular-nums">
                  <div>
                    <p className="font-display text-xl font-bold text-[#03045e]">85%</p>
                    <p className="text-xs text-[#4b607a]">Less X-ray radiation</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-[#03045e]">1 visit</p>
                    <p className="text-xs text-[#4b607a]">Permanent crowns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Services Editorial Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between bg-[#f7fbfd] hover:bg-[#caf0f8]/25 border border-[#03045e]/10 rounded-2xl p-6 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3 text-xs text-[#4b607a] tabular-nums">
                    <span className="font-semibold text-[#0077b6]">
                      {service.index}. {service.category}
                    </span>
                    <span>
                      {service.durationMinutes} min · From ${service.priceFrom.toLocaleString()}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#03045e] mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#4b607a] leading-relaxed mb-5">
                    {service.summary}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-[#0e1c36]"
                      >
                        <Check className="w-4 h-4 text-[#0077b6] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#03045e]/10 flex items-center justify-between gap-4">
                  <div className="text-xs text-[#4b607a] tabular-nums">
                    Care Plan:{' '}
                    <span className="font-semibold text-[#03045e]">
                      {service.memberPriceFrom === 0
                        ? 'Included ($0)'
                        : `$${service.memberPriceFrom.toLocaleString()}`}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookService(service.id, service.recommendedDoctorId)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077b6] hover:text-[#03045e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book service
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
