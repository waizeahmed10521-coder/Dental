import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FEE_SCHEDULE, TREATMENT_PACKAGES } from '../data/clinicData';
import { TreatmentPackage } from '../types/clinic';

interface PricingSectionProps {
  onSelectPackage: (pkg: TreatmentPackage) => void;
  onBookCustomTreatment: () => void;
}

export function PricingSection({
  onSelectPackage,
  onBookCustomTreatment,
}: PricingSectionProps) {
  const [viewMode, setViewMode] = useState<'packages' | 'fees'>('packages');
  const [pricingTier, setPricingTier] = useState<'standard' | 'member'>('standard');

  return (
    <section
      id="pricing"
      className="bg-white py-20 lg:py-28 border-t border-[#03045e]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0077b6] mb-2">
              Transparent Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#03045e] mb-3">
              Clear treatment prices and bundled care packages
            </h2>
            <p className="text-base text-[#4b607a] leading-relaxed">
              Every patient receives a written, itemized estimate before treatment begins.
              Most PPO insurance plans are accepted, and our annual Care Plan covers uninsured families.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View switcher */}
            <div
              role="tablist"
              aria-label="Pricing view mode"
              className="inline-flex items-center p-1 bg-[#caf0f8]/45 rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'packages'}
                onClick={() => setViewMode('packages')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'packages'
                    ? 'bg-[#03045e] text-white'
                    : 'text-[#03045e]/80 hover:text-[#03045e]'
                }`}
              >
                Care Packages
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'fees'}
                onClick={() => setViewMode('fees')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'fees'
                    ? 'bg-[#03045e] text-white'
                    : 'text-[#03045e]/80 hover:text-[#03045e]'
                }`}
              >
                Fee Schedule
              </button>
            </div>

            {/* Tier switcher */}
            <div
              role="tablist"
              aria-label="Pricing tier"
              className="inline-flex items-center p-1 bg-[#f7fbfd] border border-[#03045e]/10 rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={pricingTier === 'standard'}
                onClick={() => setPricingTier('standard')}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pricingTier === 'standard'
                    ? 'bg-[#0077b6] text-white'
                    : 'text-[#4b607a] hover:text-[#03045e]'
                }`}
              >
                Standard
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={pricingTier === 'member'}
                onClick={() => setPricingTier('member')}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pricingTier === 'member'
                    ? 'bg-[#0077b6] text-white'
                    : 'text-[#4b607a] hover:text-[#03045e]'
                }`}
              >
                Care Plan
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'packages' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {TREATMENT_PACKAGES.map((pkg) => {
              const displayPrice =
                pricingTier === 'member' ? pkg.memberPrice : pkg.price;
              const isFeatured = Boolean(pkg.featured);

              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl p-7 sm:p-8 border transition-colors ${
                    isFeatured
                      ? 'bg-[#03045e] text-white border-[#03045e]'
                      : 'bg-[#f7fbfd] text-[#03045e] border-[#03045e]/10 hover:border-[#0077b6]/40'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-medium mb-2 ${
                        isFeatured ? 'text-[#90e0ef]' : 'text-[#0077b6]'
                      }`}
                    >
                      {isFeatured ? 'Most Popular Package · ' : ''}
                      {pkg.audience}
                    </p>

                    <h3 className="font-display text-2xl font-bold mb-1">
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-sm mb-6 ${
                        isFeatured ? 'text-[#caf0f8]/85' : 'text-[#4b607a]'
                      }`}
                    >
                      {pkg.subtitle}
                    </p>

                    <div className="pb-6 mb-6 border-b border-current/15">
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="font-display text-4xl font-bold tracking-tight">
                          ${displayPrice.toLocaleString()}
                        </span>
                        <span
                          className={`text-sm ${
                            isFeatured ? 'text-[#caf0f8]/80' : 'text-[#4b607a]'
                          }`}
                        >
                          / {pkg.billingLabel}
                        </span>
                      </div>
                      {pkg.savingsNote && (
                        <p
                          className={`mt-1.5 text-xs font-medium ${
                            isFeatured ? 'text-[#90e0ef]' : 'text-[#0077b6]'
                          }`}
                        >
                          {pricingTier === 'member'
                            ? 'Care Plan member rate applied'
                            : pkg.savingsNote}
                        </p>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8">
                      {pkg.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#00b4d8]' : 'text-[#0077b6]'
                            }`}
                          />
                          <span
                            className={
                              isFeatured ? 'text-[#f7fbfd]/95' : 'text-[#0e1c36]'
                            }
                          >
                            {line}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      isFeatured
                        ? 'bg-[#00b4d8] text-[#03045e] hover:bg-[#90e0ef]'
                        : 'bg-[#03045e] text-white hover:bg-[#0077b6]'
                    }`}
                  >
                    Book {pkg.name}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#f7fbfd] border border-[#03045e]/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#caf0f8]/45 border-b border-[#03045e]/10 text-xs font-semibold text-[#03045e]">
                    <th className="py-4 px-6">Treatment</th>
                    <th className="py-4 px-4">Category</th>
                    <th className="py-4 px-4">Typical Visit</th>
                    <th className="py-4 px-4 text-right">
                      {pricingTier === 'member' ? 'Care Plan Fee' : 'Standard Fee'}
                    </th>
                    <th className="py-4 px-6">Insurance &amp; Financing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#03045e]/8 text-sm">
                  {FEE_SCHEDULE.map((row) => {
                    const price =
                      pricingTier === 'member' ? row.memberPrice : row.standardPrice;
                    return (
                      <tr
                        key={row.id}
                        className="hover:bg-white transition-colors"
                      >
                        <td className="py-4 px-6 font-medium text-[#03045e]">
                          {row.treatment}
                        </td>
                        <td className="py-4 px-4 text-[#4b607a]">{row.category}</td>
                        <td className="py-4 px-4 text-[#4b607a] tabular-nums">
                          {row.duration}
                        </td>
                        <td className="py-4 px-4 text-right font-semibold text-[#03045e] tabular-nums">
                          {price === 0 ? 'Included ($0)' : `$${price.toLocaleString()}`}
                        </td>
                        <td className="py-4 px-6 text-[#4b607a]">
                          {row.insuranceCoverageNote}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 bg-white border-t border-[#03045e]/10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#4b607a]">
              <span>
                Need an exact estimate for crowns, implants, or aligners? Book a 3D scan consultation.
              </span>
              <button
                type="button"
                onClick={onBookCustomTreatment}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0077b6] hover:text-[#03045e] cursor-pointer whitespace-nowrap shrink-0"
              >
                Request itemized quote
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <p className="mt-6 text-xs text-[#4b607a] leading-relaxed">
          Flexible 0% APR payment plans available over 6–12 months on treatments above $600.
          All Care Plan savings apply immediately on the day you enroll.
        </p>
      </div>
    </section>
  );
}
