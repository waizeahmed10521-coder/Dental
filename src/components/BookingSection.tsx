import { useEffect, useMemo, useState, FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  APPOINTMENT_PRIORITIES,
  DENTAL_SERVICES,
  DOCTORS,
  INSURANCE_PROVIDERS,
  TIME_SLOT_GROUPS,
  TREATMENT_PACKAGES,
} from '../data/clinicData';
import {
  AppointmentPriority,
  AppointmentRecord,
  BookingPrefill,
} from '../types/clinic';
import {
  downloadCalendarInvite,
  formatDateReadable,
  generateConfirmationCode,
  getUpcomingClinicDays,
} from '../utils/bookingStorage';

interface BookingSectionProps {
  prefill: BookingPrefill | null;
  prefillVersion: number;
  existingAppointments: AppointmentRecord[];
  onConfirmBooking: (appointment: AppointmentRecord) => void;
  onOpenMyAppointments: () => void;
}

export function BookingSection({
  prefill,
  prefillVersion,
  existingAppointments,
  onConfirmBooking,
  onOpenMyAppointments,
}: BookingSectionProps) {
  const upcomingDays = useMemo(() => getUpcomingClinicDays(12), []);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectionMode, setSelectionMode] = useState<'service' | 'package'>('service');
  const [serviceId, setServiceId] = useState<string>(DENTAL_SERVICES[0].id);
  const [packageId, setPackageId] = useState<string>(TREATMENT_PACKAGES[0].id);
  const [doctorId, setDoctorId] = useState<string>('any');
  const [priority, setPriority] = useState<AppointmentPriority>('new-patient');
  const [dateISO, setDateISO] = useState<string>(upcomingDays[0]?.dateISO ?? '');
  const [timeSlot, setTimeSlot] = useState<string>('');
  const [patientType, setPatientType] = useState<'new' | 'returning'>('new');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [insuranceProvider, setInsuranceProvider] = useState(INSURANCE_PROVIDERS[0]);
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState<AppointmentRecord | null>(null);

  // Sync external prefill triggers from Hero, Services, Doctors, or Pricing
  useEffect(() => {
    if (!prefill || prefillVersion === 0) return;

    setConfirmedRecord(null);
    setValidationError('');

    if (prefill.packageId) {
      setSelectionMode('package');
      setPackageId(prefill.packageId);
      const foundPkg = TREATMENT_PACKAGES.find((p) => p.id === prefill.packageId);
      if (foundPkg) setServiceId(foundPkg.serviceId);
    } else if (prefill.serviceId) {
      setSelectionMode('service');
      setServiceId(prefill.serviceId);
    }

    if (prefill.doctorId) {
      setDoctorId(prefill.doctorId);
    }

    if (prefill.priority) {
      setPriority(prefill.priority);
      if (prefill.priority === 'new-patient') {
        setPatientType('new');
      }
      if (prefill.priority === 'evening-weekend') {
        const satDay = upcomingDays.find((d) => d.isSaturday);
        if (satDay) setDateISO(satDay.dateISO);
      } else if (prefill.priority === 'urgent') {
        setDateISO(upcomingDays[0]?.dateISO ?? '');
      }
    }

    // Jump straight to date/time step when user already picked a service, package, or doctor
    if (prefill.serviceId || prefill.packageId || prefill.doctorId || prefill.priority) {
      setStep(2);
    } else {
      setStep(1);
    }
    setTimeSlot('');
  }, [prefill, prefillVersion, upcomingDays]);

  const selectedService =
    DENTAL_SERVICES.find((s) => s.id === serviceId) ?? DENTAL_SERVICES[0];
  const selectedPackage =
    TREATMENT_PACKAGES.find((p) => p.id === packageId) ?? TREATMENT_PACKAGES[0];
  const selectedDoctor = DOCTORS.find((d) => d.id === doctorId) ?? null;

  useEffect(() => {
    if (!selectedDoctor) return;
    const currentDay = upcomingDays.find((d) => d.dateISO === dateISO);
    if (!currentDay || !selectedDoctor.workingDays.includes(currentDay.dayOfWeek)) {
      const firstOpen = upcomingDays.find((d) =>
        selectedDoctor.workingDays.includes(d.dayOfWeek)
      );
      if (firstOpen) {
        setDateISO(firstOpen.dateISO);
        setTimeSlot('');
      }
    }
  }, [selectedDoctor, dateISO, upcomingDays]);

  const summaryTitle =
    selectionMode === 'package' ? selectedPackage.name : selectedService.title;
  const summaryPrice =
    selectionMode === 'package' ? selectedPackage.price : selectedService.priceFrom;
  const summaryDuration =
    selectionMode === 'package'
      ? Math.max(selectedService.durationMinutes, 60)
      : selectedService.durationMinutes;

  const selectedDayObj = upcomingDays.find((d) => d.dateISO === dateISO) ?? upcomingDays[0];

  // Check if a slot is occupied by an existing booking
  const isSlotBooked = (slot: string): boolean => {
    return existingAppointments.some((appt) => {
      if (appt.dateISO !== dateISO || appt.timeSlot !== slot) return false;
      if (doctorId === 'any') return false;
      return appt.doctorId === doctorId;
    });
  };

  // Determine available slot groups based on day (Saturday closes at 3:00 PM) and priority
  const visibleSlotGroups = useMemo(() => {
    const groups = TIME_SLOT_GROUPS.filter((g) => {
      if (selectedDayObj?.isSaturday && g.label === 'Evening') return false;
      return true;
    }).map((g) => ({
      ...g,
      slots: g.slots.filter((slot) => {
        if (selectedDayObj?.isSaturday && (slot === '03:45 PM' || slot === '04:30 PM')) {
          return false;
        }
        return true;
      }),
    }));

    return groups.filter((g) => g.slots.length > 0);
  }, [selectedDayObj]);

  const handleNextStep = () => {
    setValidationError('');
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!dateISO || !timeSlot) {
        setValidationError('Please select a date and an available time slot to continue.');
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setValidationError('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setValidationError('Please enter a valid email address for your confirmation.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setValidationError('Please enter a valid phone number so our desk can reach you if needed.');
      return;
    }

    const assignedDoctor =
      selectedDoctor ??
      DOCTORS.find((d) => d.id === selectedService.recommendedDoctorId) ??
      DOCTORS[0];

    const record: AppointmentRecord = {
      id: `appt-${Date.now()}`,
      confirmationCode: generateConfirmationCode(),
      serviceId: selectedService.id,
      serviceTitle: summaryTitle,
      packageName: selectionMode === 'package' ? selectedPackage.name : undefined,
      doctorId: assignedDoctor.id,
      doctorName: assignedDoctor.name,
      priority,
      dateISO,
      timeSlot,
      estimatedPrice: summaryPrice,
      durationMinutes: summaryDuration,
      patientType,
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      insuranceProvider,
      notes: notes.trim(),
      createdAtISO: new Date().toISOString(),
    };

    onConfirmBooking(record);
    setConfirmedRecord(record);
  };

  const resetForNewBooking = () => {
    setConfirmedRecord(null);
    setStep(1);
    setTimeSlot('');
    setNotes('');
    setValidationError('');
  };

  const STEP_LABELS = [
    { num: 1, title: 'Treatment & Doctor' },
    { num: 2, title: 'Date & Time' },
    { num: 3, title: 'Patient Details' },
  ];

  return (
    <section
      id="booking"
      className="bg-[#03045e] py-20 lg:py-28 text-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#90e0ef] mb-2">
              Online Booking
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
              Reserve your appointment in under two minutes
            </h2>
            <p className="text-base text-[#caf0f8]/80 leading-relaxed">
              No phone hold times or surprise bills. Pick your specialist, lock an open
              slot, and download your calendar confirmation immediately.
            </p>
          </div>

          {existingAppointments.length > 0 && (
            <button
              type="button"
              onClick={onOpenMyAppointments}
              className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#03045e] bg-[#caf0f8] hover:bg-white rounded-lg transition-colors cursor-pointer tabular-nums"
            >
              <Calendar className="w-4 h-4" />
              My Bookings ({existingAppointments.length})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Multi-Step Booking Card */}
          <div className="lg:col-span-8 bg-white text-[#03045e] rounded-2xl p-6 sm:p-8">
            {confirmedRecord ? (
              <div className="py-4">
                <div className="flex items-start gap-4 mb-6">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#caf0f8] text-[#0077b6] shrink-0">
                    <CheckCircle2 className="w-7 h-7" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#0077b6] mb-1 tabular-nums">
                      Confirmation Code: {confirmedRecord.confirmationCode}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#03045e]">
                      You are booked, {confirmedRecord.fullName.split(' ')[0]}.
                    </h3>
                    <p className="text-sm text-[#4b607a] mt-1">
                      We have reserved your chair and sent appointment details to{' '}
                      <span className="font-medium text-[#03045e]">
                        {confirmedRecord.email}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <div className="bg-[#f7fbfd] border border-[#03045e]/10 rounded-xl p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#4b607a] mb-0.5">Treatment</p>
                    <p className="font-semibold text-[#03045e]">
                      {confirmedRecord.serviceTitle}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4b607a] mb-0.5">Specialist</p>
                    <p className="font-semibold text-[#03045e]">
                      {confirmedRecord.doctorName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4b607a] mb-0.5">Date &amp; Time</p>
                    <p className="font-semibold text-[#03045e] tabular-nums">
                      {formatDateReadable(confirmedRecord.dateISO)} at {confirmedRecord.timeSlot}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4b607a] mb-0.5">Estimated Fee</p>
                    <p className="font-semibold text-[#03045e] tabular-nums">
                      ${confirmedRecord.estimatedPrice.toLocaleString()} ({confirmedRecord.durationMinutes} min)
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => downloadCalendarInvite(confirmedRecord)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0077b6] hover:bg-[#03045e] rounded-lg transition-colors cursor-pointer"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    Add to Calendar (.ics)
                  </button>
                  <button
                    type="button"
                    onClick={onOpenMyAppointments}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#03045e] bg-[#caf0f8]/60 hover:bg-[#caf0f8] rounded-lg transition-colors cursor-pointer"
                  >
                    Manage Bookings
                  </button>
                  <button
                    type="button"
                    onClick={resetForNewBooking}
                    className="px-4 py-3 text-sm font-medium text-[#4b607a] hover:text-[#03045e] cursor-pointer"
                  >
                    Book another visit
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Step Indicator */}
                <div className="flex items-center justify-between gap-2 pb-6 mb-6 border-b border-[#03045e]/10 overflow-x-auto">
                  {STEP_LABELS.map((s) => {
                    const isActive = step === s.num;
                    const isDone = step > s.num;
                    return (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => {
                          if (s.num < step || (s.num === 2 && step >= 1)) {
                            setValidationError('');
                            setStep(s.num as 1 | 2 | 3);
                          }
                        }}
                        className={`flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'text-[#03045e]'
                            : isDone
                              ? 'text-[#0077b6]'
                              : 'text-[#4b607a]/70'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold tabular-nums transition-colors ${
                            isActive
                              ? 'bg-[#03045e] text-white'
                              : isDone
                                ? 'bg-[#00b4d8] text-[#03045e]'
                                : 'bg-[#caf0f8]/60 text-[#4b607a]'
                          }`}
                        >
                          {isDone ? <Check className="w-3.5 h-3.5" /> : s.num}
                        </span>
                        <span className="text-sm font-semibold">{s.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Step 1: Service/Package + Priority + Specialist */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <span className="text-sm font-semibold text-[#03045e]">
                          1. Choose a treatment or care package
                        </span>
                        <div className="inline-flex items-center p-0.5 bg-[#caf0f8]/50 rounded-lg">
                          <button
                            type="button"
                            onClick={() => setSelectionMode('service')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                              selectionMode === 'service'
                                ? 'bg-[#03045e] text-white'
                                : 'text-[#03045e]/80'
                            }`}
                          >
                            Individual Service
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectionMode('package')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                              selectionMode === 'package'
                                ? 'bg-[#03045e] text-white'
                                : 'text-[#03045e]/80'
                            }`}
                          >
                            Care Package
                          </button>
                        </div>
                      </div>

                      {selectionMode === 'service' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {DENTAL_SERVICES.map((svc) => {
                            const selected = svc.id === serviceId;
                            return (
                              <button
                                key={svc.id}
                                type="button"
                                onClick={() => setServiceId(svc.id)}
                                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#caf0f8]/40 border-[#0077b6]'
                                    : 'bg-[#f7fbfd] border-[#03045e]/10 hover:border-[#0077b6]/40'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 text-xs text-[#0077b6] font-medium mb-1 tabular-nums">
                                  <span>{svc.category}</span>
                                  <span>${svc.priceFrom.toLocaleString()}</span>
                                </div>
                                <p className="font-semibold text-sm text-[#03045e]">
                                  {svc.title}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {TREATMENT_PACKAGES.map((pkg) => {
                            const selected = pkg.id === packageId;
                            return (
                              <button
                                key={pkg.id}
                                type="button"
                                onClick={() => {
                                  setPackageId(pkg.id);
                                  setServiceId(pkg.serviceId);
                                }}
                                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#caf0f8]/40 border-[#0077b6]'
                                    : 'bg-[#f7fbfd] border-[#03045e]/10 hover:border-[#0077b6]/40'
                                }`}
                              >
                                <p className="text-xs text-[#0077b6] font-medium mb-1 tabular-nums">
                                  ${pkg.price.toLocaleString()} · {pkg.billingLabel}
                                </p>
                                <p className="font-semibold text-sm text-[#03045e] mb-1">
                                  {pkg.name}
                                </p>
                                <p className="text-xs text-[#4b607a]">
                                  {pkg.subtitle}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div>
                      <span className="text-sm font-semibold text-[#03045e] block mb-3">
                        2. Visit pathway
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {APPOINTMENT_PRIORITIES.map((p) => {
                          const selected = p.id === priority;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setPriority(p.id)}
                              className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#03045e] text-white border-[#03045e]'
                                  : 'bg-white text-[#03045e] border-[#03045e]/12 hover:border-[#0077b6]/50'
                              }`}
                            >
                              <p className="text-sm font-semibold">{p.label}</p>
                              <p
                                className={`text-xs mt-0.5 ${
                                  selected ? 'text-[#caf0f8]' : 'text-[#4b607a]'
                                }`}
                              >
                                {p.timing}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="text-sm font-semibold text-[#03045e] block mb-3">
                        3. Preferred doctor
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setDoctorId('any')}
                          className={`px-3 py-3 text-left rounded-xl border transition-colors cursor-pointer ${
                            doctorId === 'any'
                              ? 'bg-[#caf0f8]/50 border-[#0077b6]'
                              : 'bg-[#f7fbfd] border-[#03045e]/10 hover:border-[#0077b6]/40'
                          }`}
                        >
                          <p className="text-xs font-semibold text-[#03045e]">
                            First Available
                          </p>
                          <p className="text-[11px] text-[#4b607a] mt-0.5">
                            Fastest slot
                          </p>
                        </button>
                        {DOCTORS.map((doc) => {
                          const selected = doctorId === doc.id;
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => setDoctorId(doc.id)}
                              className={`px-3 py-3 text-left rounded-xl border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#caf0f8]/50 border-[#0077b6]'
                                  : 'bg-[#f7fbfd] border-[#03045e]/10 hover:border-[#0077b6]/40'
                              }`}
                            >
                              <p className="text-xs font-semibold text-[#03045e] truncate">
                                {doc.name.replace('Dr. ', 'Dr. ')}
                              </p>
                              <p className="text-[11px] text-[#4b607a] mt-0.5 truncate">
                                {doc.specialty}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#03045e]/10 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0077b6] hover:bg-[#03045e] rounded-lg transition-colors cursor-pointer"
                      >
                        Choose Date &amp; Time
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Interactive Calendar Date & Time Slots */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="text-sm font-semibold text-[#03045e]">
                          Select an upcoming clinic day
                        </span>
                        <span className="text-xs text-[#4b607a]">
                          Sundays reserved for urgent on-call only
                        </span>
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                        {upcomingDays.map((day) => {
                          const selected = day.dateISO === dateISO;
                          const docWorksDay =
                            !selectedDoctor ||
                            selectedDoctor.workingDays.includes(day.dayOfWeek);

                          return (
                            <button
                              key={day.dateISO}
                              type="button"
                              disabled={!docWorksDay}
                              onClick={() => {
                                setDateISO(day.dateISO);
                                setTimeSlot('');
                              }}
                              className={`p-3 rounded-xl border text-center transition-colors tabular-nums ${
                                !docWorksDay
                                  ? 'bg-[#f7fbfd] text-[#4b607a]/40 border-[#03045e]/5 cursor-not-allowed line-through'
                                  : selected
                                    ? 'bg-[#03045e] text-white border-[#03045e] cursor-pointer'
                                    : 'bg-[#f7fbfd] text-[#03045e] border-[#03045e]/12 hover:border-[#0077b6] cursor-pointer'
                              }`}
                            >
                              <p
                                className={`text-[11px] font-medium ${
                                  selected ? 'text-[#90e0ef]' : 'text-[#4b607a]'
                                }`}
                              >
                                {day.weekdayShort}
                              </p>
                              <p className="font-display text-lg font-bold leading-tight my-0.5">
                                {day.dayNumber}
                              </p>
                              <p
                                className={`text-[11px] ${
                                  selected ? 'text-[#caf0f8]' : 'text-[#4b607a]'
                                }`}
                              >
                                {day.monthShort}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="text-sm font-semibold text-[#03045e] block mb-3">
                        Available times for{' '}
                        <span className="text-[#0077b6]">
                          {selectedDayObj?.fullLabel}
                        </span>
                      </span>

                      <div className="space-y-4">
                        {visibleSlotGroups.map((group) => (
                          <div key={group.label}>
                            <p className="text-xs font-medium text-[#4b607a] mb-2">
                              {group.label}
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                              {group.slots.map((slot) => {
                                const booked = isSlotBooked(slot);
                                const selected = timeSlot === slot;
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    disabled={booked}
                                    onClick={() => {
                                      setTimeSlot(slot);
                                      setValidationError('');
                                    }}
                                    className={`py-2.5 px-3 text-sm font-semibold rounded-lg border transition-colors tabular-nums ${
                                      booked
                                        ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed line-through'
                                        : selected
                                          ? 'bg-[#0077b6] text-white border-[#0077b6] cursor-pointer'
                                          : 'bg-white text-[#03045e] border-[#03045e]/15 hover:border-[#0077b6] hover:bg-[#caf0f8]/30 cursor-pointer'
                                    }`}
                                  >
                                    {booked ? `${slot} (Booked)` : slot}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {validationError && (
                      <p className="text-sm text-red-700 font-medium" role="alert">
                        {validationError}
                      </p>
                    )}

                    <div className="pt-4 border-t border-[#03045e]/10 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setValidationError('');
                          setStep(1);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4b607a] hover:text-[#03045e] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>

                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0077b6] hover:bg-[#03045e] rounded-lg transition-colors cursor-pointer"
                      >
                        Enter Patient Details
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Patient Details Form */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="inline-flex items-center p-1 bg-[#caf0f8]/50 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setPatientType('new')}
                        className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          patientType === 'new'
                            ? 'bg-[#03045e] text-white'
                            : 'text-[#03045e]/80'
                        }`}
                      >
                        New Patient
                      </button>
                      <button
                        type="button"
                        onClick={() => setPatientType('returning')}
                        className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          patientType === 'returning'
                            ? 'bg-[#03045e] text-white'
                            : 'text-[#03045e]/80'
                        }`}
                      >
                        Returning Patient
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                          Full Name *
                        </span>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Jordan Taylor"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                          required
                        />
                      </label>

                      <label className="block">
                        <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                          Phone Number *
                        </span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(503) 555-0142"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                          required
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                          Email Address *
                        </span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jordan@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                          required
                        />
                      </label>

                      <label className="block">
                        <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                          Insurance or Payment Method
                        </span>
                        <select
                          value={insuranceProvider}
                          onChange={(e) => setInsuranceProvider(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                        >
                          {INSURANCE_PROVIDERS.map((ins) => (
                            <option key={ins} value={ins}>
                              {ins}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-xs font-semibold text-[#03045e] block mb-1.5">
                        Helpful Notes for Your Dentist (optional)
                      </span>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Sensitivity areas, dental anxiety preferences, or questions..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#f7fbfd] border border-[#03045e]/15 rounded-lg focus:border-[#0077b6]"
                      />
                    </label>

                    {validationError && (
                      <p className="text-sm text-red-700 font-medium" role="alert">
                        {validationError}
                      </p>
                    )}

                    <div className="pt-4 border-t border-[#03045e]/10 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setValidationError('');
                          setStep(2);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4b607a] hover:text-[#03045e] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#03045e] hover:bg-[#0077b6] rounded-lg transition-colors cursor-pointer"
                      >
                        Confirm Appointment
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>

          {/* Right Live Booking Summary Panel */}
          <aside className="lg:col-span-4 bg-[#0077b6]/25 border border-[#90e0ef]/25 rounded-2xl p-6 sm:p-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#90e0ef] mb-1">
                Appointment Summary
              </p>
              <h3 className="font-display text-xl font-bold text-white">
                {summaryTitle}
              </h3>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/15 text-sm">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-[#90e0ef] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#caf0f8]/75">Assigned Specialist</p>
                  <p className="font-medium text-white">
                    {selectedDoctor
                      ? selectedDoctor.name
                      : 'First Available Specialist'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#90e0ef] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#caf0f8]/75">Date &amp; Time</p>
                  <p className="font-medium text-white tabular-nums">
                    {dateISO ? formatDateReadable(dateISO) : 'Not selected yet'}
                    {timeSlot ? ` · ${timeSlot}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#90e0ef] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#caf0f8]/75">Reserved Chair Time</p>
                  <p className="font-medium text-white tabular-nums">
                    {summaryDuration} minutes
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex items-baseline justify-between gap-4 tabular-nums">
              <span className="text-sm text-[#caf0f8]/80">Estimated Self-Pay</span>
              <span className="font-display text-2xl font-bold text-white">
                ${summaryPrice.toLocaleString()}
              </span>
            </div>

            <div className="pt-4 border-t border-white/15 flex items-start gap-2.5 text-xs text-[#caf0f8]/85 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#00b4d8] shrink-0 mt-0.5" />
              <span>
                No deposit charged online. Free rescheduling up to 24 hours before
                your visit. Insurance benefits are verified before treatment starts.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
