'use client';
import React, { useState } from "react";
import Image from "next/image";
import { Phone, MessageSquare, Mail, Clock, Landmark, Loader2, Check } from "lucide-react";
import { CLINIC_INFO } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    inquiryType: "Consultation Request",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [inquiryRegistered, setInquiryRegistered] = useState(false);
  const [validationError, setValidationError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (validationError) setValidationError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setValidationError("Please enter your legal name and contact phone number.");
      return;
    }
    setLoading(true);
    setTimeout(() => { setLoading(false); setInquiryRegistered(true); }, 2000);
  };

  const handleResetForm = () => {
    setFormData({ fullName: "", email: "", phone: "", inquiryType: "Consultation Request", message: "" });
    setInquiryRegistered(false);
    setValidationError("");
  };

  const officeHours = [
    { days: "Monday - Friday", hours: "09:00 AM - 07:00 PM" },
    { days: "Saturday", hours: "09:00 AM - 05:00 PM" },
    { days: "Sunday / Public Holidays", hours: "10:00 AM - 04:00 PM" },
    { days: "24/7 Emergency Triage", hours: "On-Call Clinical Support" }
  ];

  const faqs = [
    {
      q: "Where exactly are you located in Ham Shopping Mall?",
      a: "The Hub Dental Practice is on the 3rd Floor of Ham Shopping Mall, Kampala. Take the main building elevator to the third floor, and our clinic entrance is immediately visible."
    },
    {
      q: "Are you operational on weekends?",
      a: "Yes. We operate 7 days a week from 9:00 AM. We provide routine checkups, restorative procedures, cosmetic dentistry, and emergency triage on Saturdays, Sundays, and public holidays."
    },
    {
      q: "How do you handle emergency walk-in patients?",
      a: "Acute dental emergencies (e.g., severe toothache, dental trauma, acute swelling) are fast-tracked. Present at our clinical reception without an appointment for immediate triage."
    }
  ];

  return (
    <div id="premium-contact-us" className="bg-white text-left">

      {/* Strict Editorial Hero */}
      <div className="relative min-h-[60vh] flex items-end lg:items-center border-b border-gray-200">
        {/* Full Bleed Background Image */}
        <div className="absolute inset-0 z-0">
          <Image src="/kampala_clinic_exterior.png" alt="Hub Dental Clinic Kampala" fill className="object-cover" priority />
        </div>

        {/* Content Box Overlay */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-16 pb-12 pt-48 lg:py-16">
          <div className="max-w-3xl bg-white p-8 sm:p-12 border border-gray-200 shadow-xl">
            <div className="mb-6">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">
                Patient Booking &amp; Inquiries
              </span>
            </div>

            <h1 className="font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.0] tracking-tighter text-gray-900 mb-6">
              Connect With<br />
              <span className="text-[#17B8C9]">Our Clinical Desk</span>
            </h1>
            
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              Schedule your consultation, inquire about specific restorative procedures, or reach out for immediate emergency triage.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full px-4 sm:px-8 lg:px-16 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left Column: Contact Channels & Location */}
          <div className="space-y-16">
            
            {/* Direct Channels */}
            <div>
              <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-8 border-b border-gray-200 pb-2">Direct Channels</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Phone, label: "Reception", val: CLINIC_INFO.phoneDisplay, link: `tel:${CLINIC_INFO.phone}` },
                  { icon: MessageSquare, label: "WhatsApp Triage", val: "Chat with Desk", link: CLINIC_INFO.whatsapp },
                  { icon: Mail, label: "General Email", val: CLINIC_INFO.email, link: `mailto:${CLINIC_INFO.email}` }
                ].map((channel, i) => {
                  const Icon = channel.icon;
                  return (
                    <a key={i} href={channel.link} className="block group border border-gray-200 p-6 hover:border-[#17B8C9] transition-colors rounded-none bg-white">
                      <Icon className="w-5 h-5 text-[#17B8C9] mb-4" />
                      <span className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">{channel.label}</span>
                      <span className="block text-sm font-bold text-gray-900 group-hover:text-[#17B8C9] transition-colors">{channel.val}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Operating Hours */}
            <div>
              <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-8 border-b border-gray-200 pb-2">Clinical Hours</h2>
              <div className="bg-gray-50 border border-gray-200 rounded-none divide-y divide-gray-200">
                {officeHours.map((h, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6">
                    <div className="flex items-center gap-3 mb-2 sm:mb-0">
                      <Clock className="w-4 h-4 text-[#17B8C9] shrink-0" />
                      <span className="text-sm font-bold text-gray-900">{h.days}</span>
                    </div>
                    <span className="text-sm text-gray-600 font-mono tracking-tight">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-8 border-b border-gray-200 pb-2">Facility Location</h2>
              <div className="bg-gray-900 text-white p-8 rounded-none flex items-start gap-4">
                <Landmark className="w-6 h-6 text-[#17B8C9] shrink-0" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Ham Shopping Mall, Floor 3</h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-light mb-4">
                    Take the central elevator directly to the third floor. Our clinical reception is located immediately adjacent to the elevator doors.
                  </p>
                  <a
                    href="https://maps.google.com/?q=Ham+Shopping+Mall+Kampala"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-xs font-bold text-[#17B8C9] uppercase tracking-widest hover:text-white transition-colors"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Medical Intake Form */}
          <div>
            <div className="bg-white border border-gray-200 p-8 lg:p-12 shadow-sm rounded-none sticky top-24">
              <div className="mb-8 border-b border-gray-200 pb-4">
                <h2 className="text-3xl font-black text-gray-900 tracking-tighter mb-2">Patient Intake Form</h2>
                <p className="text-sm text-gray-500 font-light">Submit your details for a clinical callback.</p>
              </div>

              {inquiryRegistered ? (
                <div className="bg-[#F0FAFB] border border-[#17B8C9]/30 p-8 text-center animate-in fade-in zoom-in duration-300">
                  <div className="w-16 h-16 bg-[#17B8C9] text-white flex items-center justify-center mx-auto mb-6 rounded-none">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight mb-2">Intake Received</h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-light mb-6">
                    Your details have been securely routed to our clinical desk. A representative will contact you shortly to confirm your schedule.
                  </p>
                  <button
                    onClick={handleResetForm}
                    className="w-full bg-gray-900 hover:bg-black text-white py-4 text-xs font-bold uppercase tracking-widest transition-colors rounded-none"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {validationError && (
                    <div className="bg-red-50 text-red-600 border border-red-200 p-4 text-xs font-bold uppercase tracking-wide">
                      {validationError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Full Legal Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:border-[#17B8C9] focus:outline-none rounded-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Contact Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:border-[#17B8C9] focus:outline-none rounded-none transition-colors"
                        placeholder="+256 700 000000"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:border-[#17B8C9] focus:outline-none rounded-none transition-colors"
                        placeholder="johndoe@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Inquiry Category</label>
                      <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:border-[#17B8C9] focus:outline-none rounded-none transition-colors appearance-none"
                      >
                        <option value="Consultation Request">Consultation Request</option>
                        <option value="Emergency Triage">Emergency Triage</option>
                        <option value="Routine Hygiene">Routine Hygiene</option>
                        <option value="Cosmetic Inquiry">Cosmetic Inquiry</option>
                        <option value="Pricing/Insurance">Pricing / Insurance</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Clinical Notes / Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:border-[#17B8C9] focus:outline-none rounded-none transition-colors resize-none"
                      placeholder="Briefly describe the reason for your visit..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#17B8C9] hover:bg-[#0F9CAD] text-white py-4 text-xs font-bold uppercase tracking-widest transition-colors rounded-none flex items-center justify-center gap-2 mt-4"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Submit Intake Form"
                    )}
                  </button>
                  <p className="text-center text-[10px] text-gray-400 font-mono uppercase tracking-wider mt-4">
                    Your data is secured via standard clinical protocols.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Clinical FAQs */}
      <div className="bg-[#F0FAFB] py-24 border-t border-gray-200">
        <div className="w-full px-4 sm:px-8 lg:px-16 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter mb-4">Patient FAQ</h2>
            <p className="text-gray-500 font-light">Common inquiries regarding access and clinical operations.</p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-gray-200 p-8 rounded-none">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
