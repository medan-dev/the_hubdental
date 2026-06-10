'use client';
import Image from "next/image";
import { useState } from "react";
import { CLINIC_SERVICES } from "../data";
import { ServiceItem } from "../types";
import { ShieldAlert, Sparkles, Smile, Heart, CheckCircle, Clock, Coins, Stethoscope, ArrowRight, Star } from "lucide-react";

interface ServicesProps {
  onBookService: (serviceTitle: string) => void;
}

const serviceBgColors: Record<string, string> = {
  "General": "from-blue-600/90 to-[#0F9CAD]/90",
  "Cosmetic": "from-purple-600/90 to-[#17B8C9]/90",
  "Emergency": "from-red-600/90 to-orange-600/90",
  "Preventive": "from-emerald-600/90 to-teal-600/90",
};

const serviceImages: Record<string, string> = {
  "General": "/dental_treatment_room.png",
  "Cosmetic": "/patient_smile_result.png",
  "Emergency": "/dental_clinic_hero.png",
  "Preventive": "/dentist_examining_patient.png",
};

const categoryBadgeColors: Record<string, string> = {
  "General": "bg-blue-100 text-blue-700 border-blue-200",
  "Cosmetic": "bg-purple-100 text-purple-700 border-purple-200",
  "Emergency": "bg-red-100 text-red-700 border-red-200",
  "Preventive": "bg-emerald-100 text-emerald-700 border-emerald-200",
};

export default function Services({ onBookService }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "General" | "Cosmetic" | "Emergency" | "Preventive">("All");
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const categories = ["All", "General", "Cosmetic", "Emergency", "Preventive"] as const;

  const filteredServices = CLINIC_SERVICES.filter(
    (s) => selectedCategory === "All" || s.category === selectedCategory
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "General": return <Stethoscope className="w-5 h-5" />;
      case "Cosmetic": return <Sparkles className="w-5 h-5" />;
      case "Emergency": return <ShieldAlert className="w-5 h-5" />;
      case "Preventive": return <Smile className="w-5 h-5" />;
      default: return <Heart className="w-5 h-5" />;
    }
  };

  return (
    <div id="services-section" className="bg-gray-50 text-left">
      
      {/* Editorial Hero Layout */}
      <div className="relative min-h-[60vh] flex items-end lg:items-center border-b border-gray-200">
        {/* Full Bleed Background Image */}
        <div className="absolute inset-0 z-0">
          <Image src="/dental_treatment_room.png" alt="Dental Services" fill className="object-cover" priority />
        </div>

        {/* Content Box Overlay */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-16 pb-12 pt-48 lg:py-16">
          <div className="max-w-3xl bg-white p-8 sm:p-12 border border-gray-200 shadow-xl">
            <div className="mb-6">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">
                Clinical Department Services
              </span>
            </div>

            <h1 className="font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.0] tracking-tighter text-gray-900 mb-6">
              Routine, Specialist &<br />
              <span className="text-[#17B8C9]">Urgent Dental Care</span>
            </h1>
            
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              Every clinical action is documented with strict medical-grade standards, enabling seamless integration with hospital networks and insurance validation workflows.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="w-full px-4 sm:px-8 lg:px-16">
          <div id="services-category-filters" className="flex gap-0 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setExpandedServiceId(null); }}
                className={`flex items-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "border-[#17B8C9] text-[#0F9CAD] bg-[#17B8C9]/5"
                    : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
                }`}
              >
                <span className={`${selectedCategory === cat ? "text-[#0F9CAD]" : "text-gray-400"}`}>
                  {getCategoryIcon(cat)}
                </span>
                {cat === "All" ? "All Departments" : `${cat} Care`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-12">
        <div id="services-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
          {filteredServices.map((service) => {
            const isExpanded = expandedServiceId === service.id;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className={`w-full max-w-[360px] mx-auto flex flex-col bg-white overflow-hidden rounded-none transition-all duration-200 ${
                  isExpanded ? "border-2 border-[#17B8C9]" : "border border-gray-200 hover:border-[#17B8C9]"
                }`}
              >
                {/* Card Image Header */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <Image
                    src={serviceImages[service.category] || "/dental_clinic_hero.png"}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-white/10 mix-blend-overlay" />
                  <div className="absolute bottom-0 left-0 bg-white px-4 py-2 border-t border-r border-gray-200">
                    <div className="flex items-center gap-2 text-gray-900 text-[10px] font-mono uppercase tracking-wider font-bold">
                      {getCategoryIcon(service.category)}
                      {service.category} Care
                    </div>
                  </div>
                </div>

                {/* Title and Short Desc */}
                <div className="px-6 pt-6 pb-2">
                  <h3 className="text-xl font-black text-gray-900 leading-tight mb-2">{service.title}</h3>
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 px-6 pb-6 space-y-4">
                  <p className="text-xs text-gray-600 leading-relaxed">{service.shortDesc}</p>

                  {/* Quick meta */}
                  <div className="flex gap-4 text-xs text-gray-500 font-mono">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#17B8C9]" />
                      {service.duration}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Coins className="w-3.5 h-3.5 text-[#17B8C9]" />
                      {service.priceEst}
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="pt-4 space-y-4 border-t border-gray-100 animate-in fade-in duration-200">
                      <div>
                        <h4 className="text-xs font-black text-[#0F9CAD] uppercase tracking-wider mb-2">Detailed Description</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">{service.longDesc}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-[#0F9CAD] uppercase tracking-wider mb-2">Patient Benefits</h4>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-gray-50  p-3 text-[10px] font-mono text-gray-400 border border-gray-200">
                        Medical Classification Code: {service.snomedCode}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto pt-4 border-t border-gray-100">
                    <button
                      id={`service-toggle-${service.id}`}
                      onClick={() => setExpandedServiceId(isExpanded ? null : service.id)}
                      className="flex-1 py-2.5 text-xs font-bold text-[#0F9CAD] bg-[#17B8C9]/5 hover:bg-[#17B8C9]/10  transition-colors border border-[#17B8C9]/20 cursor-pointer"
                    >
                      {isExpanded ? "Collapse" : "View Details"}
                    </button>
                    <button
                      id={`service-book-${service.id}`}
                      onClick={() => onBookService(service.title)}
                      className="flex-1 py-2.5 text-xs font-bold bg-[#17B8C9] hover:bg-[#0F9CAD] text-white  transition-all flex items-center justify-center gap-2 cursor-pointer group shadow-sm shadow-[#17B8C9]/20 hover:shadow-md hover:shadow-[#17B8C9]/30"
                    >
                      Book This Service
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Emergency CTA Banner */}
        <div className="mt-12 relative  overflow-hidden">
          <div className="absolute inset-0">
            <Image src="/dental_clinic_hero.png" alt="Emergency dental care" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-red-700/95 to-red-900/90" />
          </div>
          <div className="relative z-10 px-8 sm:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <div className="flex items-center gap-2 mb-2">
                <ShieldAlert className="w-5 h-5 text-red-300" />
                <span className="text-red-300 font-mono text-xs uppercase tracking-widest font-bold">Dental Emergency?</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">Immediate Care Available<br />7 Days a Week</h3>
              <p className="text-white/70 text-sm mt-1">Same-day appointments for severe pain, trauma, or dental emergencies.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={() => onBookService("Emergency Dental Care")}
                className="px-8 py-4  bg-white text-red-700 font-bold text-sm uppercase tracking-wider hover:bg-red-50 transition-all cursor-pointer whitespace-nowrap"
              >
                Emergency Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
