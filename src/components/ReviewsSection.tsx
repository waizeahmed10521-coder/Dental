import { useState, FormEvent } from 'react';
import { Star, Plus, X } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';
import { PatientReview, ServiceCategory } from '../types/clinic';

interface ReviewsSectionProps {
  reviews: PatientReview[];
  onAddReview: (review: PatientReview) => void;
}

const FILTER_OPTIONS: ('All' | ServiceCategory)[] = [
  'All',
  'Preventive',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
];

export function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [filter, setFilter] = useState<'All' | ServiceCategory>('All');
  const [formOpen, setFormOpen] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [treatment, setTreatment] = useState('New Patient Essential');
  const [category, setCategory] = useState<ServiceCategory>('Preventive');
  const [doctorName, setDoctorName] = useState(DOCTORS[0].name);
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [outcome, setOutcome] = useState('');
  const [error, setError] = useState('');

  const filteredReviews =
    filter === 'All'
      ? reviews
      : reviews.filter((r) => r.category === filter);

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || quote.trim().length < 18) {
      setError('Please enter your name and at least a short sentence about your visit.');
      return;
    }

    const now = new Date();
    const newReview: PatientReview = {
      id: `rev-user-${Date.now()}`,
      patientName: patientName.trim(),
      treatment: treatment.trim() || 'General Visit',
      category,
      doctorName,
      rating,
      date: now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      quote: quote.trim(),
      outcome: outcome.trim() || 'Completed treatment at Clearwater Dental.',
      verified: false,
    };

    onAddReview(newReview);
    setPatientName('');
    setQuote('');
    setOutcome('');
    setRating(5);
    setError('');
    setFormOpen(false);
    setFilter('All');
  };

  return (
    <section
      id="reviews"
      className="bg-[#f7fbfd] py-20 lg:py-28 border-t border-[#03045e]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & proof rating */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0077b6] mb-2">
              Patient Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#03045e] mb-3">
              Verified outcomes from people we care for
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#4b607a] tabular-nums">
              <span className="inline-flex items-center gap-1 text-[#03045e] font-semibold">
                <Star className="w-4 h-4 fill-[#0077b6] text-[#0077b6]" />
                {avgRating} out of 5
              </span>
              <span aria-hidden="true" className="text-[#90e0ef]">
                ·
              </span>
              <span>Based on {634 + reviews.length} patient visits</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter patient reviews"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#caf0f8]/45 rounded-lg"
            >
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={filter === opt}
                  onClick={() => setFilter(opt)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === opt
                      ? 'bg-[#03045e] text-white'
                      : 'text-[#03045e]/80 hover:text-[#03045e]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setFormOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#03045e] bg-white border border-[#03045e]/15 hover:border-[#0077b6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {formOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {formOpen ? 'Close Form' : 'Leave a Review'}
            </button>
          </div>
        </div>

        {/* Inline Add Review Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mb-10 bg-white border border-[#0077b6]/30 rounded-2xl p-6 sm:p-8"
          >
            <h3 className="font-display text-lg font-bold text-[#03045e] mb-4">
              Share your experience at Clearwater Dental
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <label className="block">
                <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                  Your Name
                </span>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Samuel Ortiz"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                  required
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                  Treatment Category
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                >
                  <option value="Preventive">Preventive</option>
                  <option value="Cosmetic">Cosmetic</option>
                  <option value="Restorative">Restorative</option>
                  <option value="Orthodontics">Orthodontics</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                  Doctor Seen
                </span>
                <select
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                >
                  {DOCTORS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <label className="block">
                <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                  Specific Treatment
                </span>
                <input
                  type="text"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  placeholder="e.g. Same-Day Ceramic Crown"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                />
              </label>

              <div>
                <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                  Rating
                </span>
                <div className="flex items-center gap-1.5 h-[42px]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      aria-label={`Rate ${n} out of 5 stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          n <= rating
                            ? 'fill-[#0077b6] text-[#0077b6]'
                            : 'text-[#90e0ef]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <label className="block mb-4">
              <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                Your Review
              </span>
              <textarea
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Tell future patients what your appointment felt like..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                required
              />
            </label>

            <label className="block mb-4">
              <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                Key Outcome (optional)
              </span>
              <input
                type="text"
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                placeholder="e.g. Zero sensitivity and finished in one visit"
                className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
              />
            </label>

            {error && <p className="text-sm text-red-700 mb-3">{error}</p>}

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 text-sm font-medium text-[#4b607a] hover:text-[#03045e] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#03045e] hover:bg-[#0077b6] rounded-lg transition-colors cursor-pointer"
              >
                Post Review
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between bg-white border border-[#03045e]/10 rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < review.rating
                            ? 'fill-[#0077b6] text-[#0077b6]'
                            : 'text-[#caf0f8]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#4b607a] tabular-nums">
                    {review.date}
                  </span>
                </div>

                <p className="text-sm text-[#0e1c36] leading-relaxed mb-4">
                  “{review.quote}”
                </p>

                <p className="text-xs font-medium text-[#0077b6] mb-5">
                  Outcome: {review.outcome}
                </p>
              </div>

              <div className="pt-4 border-t border-[#03045e]/10">
                <p className="text-sm font-semibold text-[#03045e]">
                  {review.patientName}
                </p>
                <p className="text-xs text-[#4b607a] mt-0.5">
                  {review.treatment} · {review.doctorName}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
