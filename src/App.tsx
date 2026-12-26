/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppointmentsDrawer } from './components/AppointmentsDrawer';
import { BookingSection } from './components/BookingSection';
import { DoctorModal } from './components/DoctorModal';
import { DoctorsSection } from './components/DoctorsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PricingSection } from './components/PricingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { INITIAL_REVIEWS } from './data/clinicData';
import {
  AppointmentPriority,
  AppointmentRecord,
  BookingPrefill,
  DoctorProfile,
  PatientReview,
  TreatmentPackage,
} from './types/clinic';
import {
  loadAppointments,
  loadCustomReviews,
  saveAppointments,
  saveCustomReviews,
} from './utils/bookingStorage';

export default function App() {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    loadAppointments()
  );
  const [reviews, setReviews] = useState<PatientReview[]>(() => [
    ...loadCustomReviews(),
    ...INITIAL_REVIEWS,
  ]);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [prefillVersion, setPrefillVersion] = useState(0);

  useEffect(() => {
    saveAppointments(appointments);
  }, [appointments]);

  const scrollToBooking = (prefill?: BookingPrefill) => {
    if (prefill) {
      setBookingPrefill(prefill);
      setPrefillVersion((v) => v + 1);
    }
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConfirmBooking = (record: AppointmentRecord) => {
    setAppointments((prev) => [record, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddReview = (review: PatientReview) => {
    setReviews((prev) => {
      const updated = [review, ...prev];
      const customOnly = updated.filter((r) => r.id.startsWith('rev-user-'));
      saveCustomReviews(customOnly);
      return updated;
    });
  };

  const handleSelectPackage = (pkg: TreatmentPackage) => {
    scrollToBooking({ packageId: pkg.id, serviceId: pkg.serviceId });
  };

  const handleBookWithPriority = (priority?: AppointmentPriority) => {
    scrollToBooking(priority ? { priority } : undefined);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7fbfd] text-[#03045e]">
      <Header onBookClick={() => scrollToBooking()} />

      <main className="flex-1">
        <Hero
          onBookWithPriority={handleBookWithPriority}
          savedAppointmentsCount={appointments.length}
          onOpenMyAppointments={() => setDrawerOpen(true)}
        />

        <ServicesSection
          onBookService={(serviceId, doctorId) =>
            scrollToBooking({ serviceId, doctorId })
          }
        />

        <DoctorsSection
          onSelectDoctor={(doc) => setSelectedDoctor(doc)}
          onBookWithDoctor={(doctorId) => scrollToBooking({ doctorId })}
        />

        <PricingSection
          onSelectPackage={handleSelectPackage}
          onBookCustomTreatment={() =>
            scrollToBooking({ serviceId: 'preventive-exam', priority: 'new-patient' })
          }
        />

        <ReviewsSection reviews={reviews} onAddReview={handleAddReview} />

        <BookingSection
          prefill={bookingPrefill}
          prefillVersion={prefillVersion}
          existingAppointments={appointments}
          onConfirmBooking={handleConfirmBooking}
          onOpenMyAppointments={() => setDrawerOpen(true)}
        />
      </main>

      <Footer
        onBookClick={() => scrollToBooking()}
        onOpenMyAppointments={() => setDrawerOpen(true)}
      />

      <DoctorModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        onBookWithDoctor={(doctorId) => scrollToBooking({ doctorId })}
      />

      <AppointmentsDrawer
        open={drawerOpen}
        appointments={appointments}
        onClose={() => setDrawerOpen(false)}
        onCancelAppointment={handleCancelAppointment}
        onBookNew={() => scrollToBooking()}
      />
    </div>
  );
}
