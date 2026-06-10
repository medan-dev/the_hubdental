'use client';
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import PatientPortal from "../components/PatientPortal";
import About from "../components/About";
import Contact from "../components/Contact";
import AppointmentForm from "../components/AppointmentForm";
import Logo from "../components/Logo";
import { Phone, MessageSquare, X } from "lucide-react";
import { CLINIC_INFO } from "../data";

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "services" | "portal" | "about" | "contact">("home");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [modalServicePrefill, setModalServicePrefill] = useState("");
  const [modalNotesPrefill, setModalNotesPrefill] = useState("");

  const handleBookServiceDirect = (serviceTitle: string) => {
    setModalServicePrefill(serviceTitle);
    setModalNotesPrefill(`Consultation request for specialized: ${serviceTitle}`);
    setShowBookingModal(true);
  };

  const handleOpenBookingSimple = () => {
    setModalServicePrefill("General Consultation");
    setModalNotesPrefill("");
    setShowBookingModal(true);
  };

  const handleGoToPortalWithPrefill = () => {
    setActiveTab("portal");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-white min-h-screen flex flex-col font-sans selection:bg-[#17B8C9]/35 selection:text-slate-900 overflow-x-hidden">
      {/* Sticky Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={handleOpenBookingSimple}
      />

      {/* Main Content Stage */}
      <main className="flex-1 mt-18">
        {activeTab === "home" && (
          <Hero
            onOpenBooking={handleOpenBookingSimple}
            onGoToPortal={handleGoToPortalWithPrefill}
            onGoToServices={() => {
              setActiveTab("services");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeTab === "services" && (
          <Services onBookService={handleBookServiceDirect} />
        )}

        {activeTab === "about" && (
          <About />
        )}

        {activeTab === "contact" && (
          <Contact />
        )}

        {activeTab === "portal" && (
          <PatientPortal />
        )}
      </main>

      {/* Unified Enterprise Footer in Dark Green-Blue and White */}
      <footer className="bg-[#0F9CAD] text-white border-t border-[#17B8C9]/30 shrink-0">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            {/* Brand column */}
            <div className="space-y-3 md:col-span-1 flex flex-col items-center text-center md:items-start md:text-left">
              <Logo size="sm" variant="horizontal" isDarkBg={true} />
              <p className="text-xs leading-relaxed text-white/90 max-w-xs font-semibold">
                Routine, Specialist, and Emergency dental services delivered in a bespoke, clinical environment in Kampala.
              </p>
            </div>

            {/* Ingress instructions column */}
            <div className="space-y-3 flex flex-col items-center text-center md:items-start md:text-left">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#17B8C9] bg-white px-2 py-0.5  inline-block">Location</h4>
              <p className="text-xs leading-relaxed text-white/90 font-semibold">
                Ham Shopping Mall, Floor 3 (Plot 748, Makerere Hill Road). Kampala, Uganda. Take the elevator directly to the Third Floor.
              </p>
            </div>

            {/* Standards and Contact Wrapper for Mobile Flex */}
            <div className="flex flex-row justify-between gap-6 md:col-span-2">
              {/* Standards column */}
              <div className="space-y-3 flex-1">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#17B8C9] bg-white px-2 py-0.5 inline-block rounded-sm">Standards</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-white/90 font-medium">
                  <li>• Certified Digital Records</li>
                  <li>• HL7 FHIR Interoperable</li>
                  <li>• SNOMED-CT Medical Taxonomy</li>
                </ul>
              </div>

              {/* Contact column */}
              <div className="space-y-3 flex-1">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#17B8C9] bg-white px-2 py-0.5 inline-block rounded-sm">Get In Touch</h4>
                <div className="space-y-2 text-xs sm:text-sm font-medium">
                  <p className="text-white text-sm sm:text-base font-bold tracking-tight">{CLINIC_INFO.phoneDisplay}</p>
                  <p className="text-white break-all">info@hubdentalkampala.com</p>
                  <p className="text-white/80">Open 7 Days a week from 09:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-white/85 font-bold uppercase font-mono tracking-wider">
            <p>
              © {new Date().getFullYear()} The Hub Dental Practice Kampala. All rights reserved.{" "}
              <a href="https://mctech-hubsystems.kesug.com/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400 transition-colors">
                Developed by Mctech-hub Systems
              </a>
            </p>
            <p className="font-mono">
              The Hub Dental Practice • Kampala Flagship Facility
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons (FABs) in bottom right with Standard Corners */}
      <div id="floating-actions" className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        {/* Call FAB */}
        <a
          id="fab-call"
          href={`tel:${CLINIC_INFO.phone}`}
          className="w-14 h-14 bg-white border-2 border-[#17B8C9] text-[#17B8C9] hover:bg-[#17B8C9] hover:text-white flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-300"
          title="Call Core Desk"
        >
          <Phone className="w-6 h-6" strokeWidth={2} />
        </a>

        {/* WhatsApp FAB */}
        <a
          id="fab-whatsapp"
          href={`https://wa.me/${CLINIC_INFO.phone}?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20a%20dental%20appointment%20at%20The%20Hub%20Dental%20Practice%20Kampala.`}
          target="_blank"
          referrerPolicy="no-referrer"
          className="w-14 h-14 bg-white border-2 border-[#22C55E] text-[#22C55E] hover:bg-[#22C55E] hover:text-white flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-300"
          title="WhatsApp Secure Chat"
        >
          <MessageSquare className="w-6 h-6" strokeWidth={2} />
        </a>
      </div>

      {/* Floating Global Booking Modal */}
      {showBookingModal && (
        <div id="global-booking-modal" className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="relative w-full max-w-md my-auto">
            <button
              id="close-booking-modal"
              onClick={() => setShowBookingModal(false)}
              className="absolute -top-10 right-0 p-2 text-white/70 hover:text-white transition-colors z-10 cursor-pointer flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider"
            >
              <X className="w-4 h-4" /> Close
            </button>
            <AppointmentForm
              prefillService={modalServicePrefill}
              prefillNotes={modalNotesPrefill}
              onBookingSuccess={() => {}}
            />
          </div>
        </div>
      )}
    </div>
  );
}
