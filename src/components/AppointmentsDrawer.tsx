import { useEffect } from 'react';
import { Calendar, CalendarPlus, Trash2, X } from 'lucide-react';
import { AppointmentRecord } from '../types/clinic';
import { downloadCalendarInvite, formatDateReadable } from '../utils/bookingStorage';

interface AppointmentsDrawerProps {
  open: boolean;
  appointments: AppointmentRecord[];
  onClose: () => void;
  onCancelAppointment: (id: string) => void;
  onBookNew: () => void;
}

export function AppointmentsDrawer({
  open,
  appointments,
  onClose,
  onCancelAppointment,
  onBookNew,
}: AppointmentsDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#03045e]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointments-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#03045e]/10 flex items-center justify-between gap-4">
          <div>
            <h2
              id="appointments-drawer-title"
              className="font-display text-lg font-bold text-[#03045e]"
            >
              My Appointments
            </h2>
            <p className="text-xs text-[#4b607a] tabular-nums">
              {appointments.length} upcoming {appointments.length === 1 ? 'visit' : 'visits'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointments drawer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#03045e] hover:bg-[#caf0f8]/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {appointments.length === 0 ? (
            <div className="py-12 text-center">
              <Calendar className="w-10 h-10 text-[#90e0ef] mx-auto mb-3" />
              <p className="font-display text-base font-semibold text-[#03045e] mb-1">
                No upcoming bookings yet
              </p>
              <p className="text-sm text-[#4b607a] mb-6">
                Reserve a consultation, cleaning, or cosmetic visit online in two minutes.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookNew();
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0077b6] hover:bg-[#03045e] rounded-lg transition-colors cursor-pointer"
              >
                Book an Appointment
              </button>
            </div>
          ) : (
            appointments.map((appt) => (
              <div
                key={appt.id}
                className="bg-[#f7fbfd] border border-[#03045e]/10 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#0077b6] tabular-nums">
                      {appt.confirmationCode}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#03045e]">
                      {appt.serviceTitle}
                    </h3>
                    <p className="text-xs text-[#4b607a] mt-0.5">{appt.doctorName}</p>
                  </div>
                  <p className="text-sm font-semibold text-[#03045e] tabular-nums shrink-0">
                    ${appt.estimatedPrice.toLocaleString()}
                  </p>
                </div>

                <div className="text-xs text-[#0e1c36] tabular-nums pt-2 border-t border-[#03045e]/10">
                  <p className="font-medium">
                    {formatDateReadable(appt.dateISO)} at {appt.timeSlot}
                  </p>
                  <p className="text-[#4b607a] mt-0.5">
                    Patient: {appt.fullName} · {appt.insuranceProvider}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => downloadCalendarInvite(appt)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0077b6] hover:text-[#03045e] cursor-pointer"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    Download .ics
                  </button>
                  <button
                    type="button"
                    onClick={() => onCancelAppointment(appt.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:text-red-900 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Cancel Visit
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
