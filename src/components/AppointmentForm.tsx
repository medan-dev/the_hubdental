import React, { useState, useEffect } from "react";
import { Calendar, User, Phone, Mail, FileText, ChevronRight, Check, Clock, MapPin, MessageSquare, UserCheck } from "lucide-react";
import { CLINIC_INFO, CLINIC_SERVICES } from "../data";
import { ScheduledMedicalAppointment } from "../types";

interface AppointmentFormProps {
  onBookingSuccess: (appointment: ScheduledMedicalAppointment) => void;
  prefillService?: string;
  prefillNotes?: string;
  currentPatientId?: string;
  currentPatientName?: string;
}

export default function AppointmentForm({
  onBookingSuccess,
  prefillService = "",
  prefillNotes = "",
  currentPatientId = "pat-guest-123",
  currentPatientName = ""
}: AppointmentFormProps) {
  const [patientName, setPatientName] = useState(currentPatientName);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState("General & Restorative Care");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [notes, setNotes] = useState(prefillNotes);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastBookedApt, setLastBookedApt] = useState<ScheduledMedicalAppointment | null>(null);

  useEffect(() => { if (prefillService) setServiceType(prefillService); }, [prefillService]);
  useEffect(() => { if (prefillNotes) setNotes(prefillNotes); }, [prefillNotes]);
  useEffect(() => { if (currentPatientName) setPatientName(currentPatientName); }, [currentPatientName]);

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!patientName.trim()) { setError("Please enter your full name."); return; }
    if (!phone.trim()) { setError("Please provide a valid phone number."); return; }
    if (!startDate) { setError("Please select a preferred date."); return; }

    setLoading(true);
    try {
      let activePatId = currentPatientId;
      if (currentPatientId === "pat-guest-123" || !currentPatientId) {
        const regRes = await fetch("/api/agents/registration", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            givenNames: patientName.split(" ")[0],
            familyName: patientName.split(" ").slice(1).join(" ") || "Kampala",
            phoneNumber: phone,
            emailAddress: email,
            genderIdentity: "unknown",
            dateOfBirth: "1994-01-01"
          })
        });
        if (regRes.ok) {
          const registered = await regRes.json();
          activePatId = registered.identifier;
        }
      }

      const aptRes = await fetch("/api/agents/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientIdentifier: activePatId,
          patientFullName: patientName,
          serviceType,
          scheduledStartTime: `${startDate}T${startTime}:00`,
          clinicalNotes: notes
        })
      });

      if (!aptRes.ok) throw new Error("Unable to create appointment. Please try again.");
      const bookedRecord = (await aptRes.json()) as ScheduledMedicalAppointment;
      setLastBookedApt(bookedRecord);
      onBookingSuccess(bookedRecord);
    } catch (err: any) {
      setError(err.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const generateWhatsAppLink = () => {
    if (!lastBookedApt) return "";
    const serviceName = lastBookedApt.serviceCategory?.[0]?.descriptiveText || serviceType;
    const formattedDate = new Date(lastBookedApt.scheduledStartTime).toLocaleDateString("en-UG", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
    const message = `Hello The Hub Dental Practice!\n\nI have booked an appointment:\n• Name: ${lastBookedApt.patientFullName}\n• Service: ${serviceName}\n• Date & Time: ${formattedDate} at ${startTime}\n• Ticket ID: ${lastBookedApt.identifier}\n\nPlease confirm my slot. Thank you.`;
    return `https://wa.me/${CLINIC_INFO.whatsapp.replace("+", "") || "256779101638"}?text=${encodeURIComponent(message)}`;
  };

  if (lastBookedApt) {
    return (
      <div id="booking-success-screen" className="bg-white border border-gray-200 p-6 text-left space-y-5 max-w-md w-full mx-auto">
        {/* Success Header */}
        <div className="text-center space-y-3 pb-4 border-b border-gray-100">
          <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
            <Check className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-gray-900 text-base">Appointment Registered</h3>
            <p className="text-xs text-gray-500 mt-1">Confirm your slot via WhatsApp to secure your queue position.</p>
          </div>
        </div>

        {/* Ticket summary */}
        <div className="space-y-3 text-xs">
          <div className="flex items-start gap-3">
            <UserCheck className="w-4 h-4 text-[#17B8C9] shrink-0 mt-0.5" />
            <div>
              <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">Patient Name</span>
              <span className="font-bold text-gray-900">{lastBookedApt.patientFullName}</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="w-4 h-4 text-[#17B8C9] shrink-0 mt-0.5" />
            <div>
              <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">Date &amp; Time</span>
              <span className="font-bold text-gray-900">
                {new Date(lastBookedApt.scheduledStartTime).toLocaleDateString("en-UG", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} · {startTime}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#17B8C9] shrink-0 mt-0.5" />
            <div>
              <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">Location</span>
              <span className="text-gray-600">Ham Shopping Mall, 3rd Floor — where the elevator opens</span>
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-200 p-3 font-mono text-[10px] text-gray-400 flex justify-between">
            <span>Ticket ID:</span>
            <span className="font-bold text-gray-700">{lastBookedApt.identifier}</span>
          </div>
        </div>

        {/* WhatsApp confirm CTA */}
        <a
          id="whatsapp-confirm-cta"
          href={generateWhatsAppLink()}
          target="_blank"
          referrerPolicy="no-referrer"
          className="flex w-full py-3.5 bg-[#22C55E] hover:bg-emerald-600 text-white font-bold text-xs font-mono uppercase tracking-widest transition-colors items-center justify-center gap-2 cursor-pointer rounded-none"
        >
          <MessageSquare className="w-4 h-4 fill-white" />
          Confirm on WhatsApp
        </a>

        <button
          id="book-another-btn"
          onClick={() => { setLastBookedApt(null); setNotes(""); setStartDate(""); }}
          className="w-full py-2.5 border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-600 transition-colors cursor-pointer rounded-none"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div id="booking-form-box" className="bg-white border border-gray-200 p-6 text-left w-full md:w-[40%] lg:w-[30%] min-w-[320px] mx-auto rounded-none">
      {/* Form Header */}
      <div className="border-b border-gray-100 pb-4 mb-5">
        <p className="text-[10px] font-mono font-bold text-[#17B8C9] uppercase tracking-widest mb-0.5">Open 7 Days a Week</p>
        <h3 className="font-black text-gray-900 text-lg">Book a Dental Appointment</h3>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
          {error}
        </div>
      )}

      <form onSubmit={handleBookAppointment} className="space-y-4">
        {/* Name */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-3 h-3 text-[#17B8C9]" /> Full Name *
          </label>
          <input
            type="text"
            id="booking-name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="e.g. Derrick Musoke"
            className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 focus:border-[#17B8C9] outline-none rounded-none transition-colors"
            required
          />
        </div>

        {/* Phone + Email side by side */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-[#17B8C9]" /> Phone *
            </label>
            <input
              type="text"
              id="booking-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0779 101638"
              className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 focus:border-[#17B8C9] outline-none rounded-none transition-colors"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="w-3 h-3 text-[#17B8C9]" /> Email
            </label>
            <input
              type="email"
              id="booking-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Optional"
              className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 focus:border-[#17B8C9] outline-none rounded-none transition-colors"
            />
          </div>
        </div>

        {/* Service */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">Service Requested</label>
          <select
            id="booking-service"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 focus:border-[#17B8C9] outline-none bg-white"
          >
            {CLINIC_SERVICES.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
            <option value="General Consultation">General Routine Checkup</option>
          </select>
        </div>

        {/* Date + Time side by side */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3 h-3 text-[#17B8C9]" /> Date *
            </label>
            <input
              type="date"
              id="booking-date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 focus:border-[#17B8C9] outline-none bg-white"
              min={new Date().toISOString().split("T")[0]}
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-[#17B8C9]" /> Time
            </label>
            <select
              id="booking-time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 focus:border-[#17B8C9] outline-none bg-white"
            >
              <option value="09:00">09:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="13:30">01:30 PM</option>
              <option value="14:30">02:30 PM</option>
              <option value="15:30">03:30 PM</option>
              <option value="16:30">04:30 PM</option>
            </select>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="w-3 h-3 text-[#17B8C9]" /> Symptoms / Notes
          </label>
          <textarea
            id="booking-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Describe your symptoms or any previous dental treatment..."
            className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 focus:border-[#17B8C9] outline-none resize-none h-20"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          id="booking-submit"
          disabled={loading}
          className={`w-full py-3.5 text-white font-bold text-sm uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer ${
            loading ? "bg-[#17B8C9]/70" : "bg-[#17B8C9] hover:bg-[#0F9CAD]"
          }`}
        >
          {loading ? (
            <span className="font-mono text-xs">Processing...</span>
          ) : (
            <>Confirm Booking <ChevronRight className="w-4 h-4" /></>
          )}
        </button>
      </form>
    </div>
  );
}
