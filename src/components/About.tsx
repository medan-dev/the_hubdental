'use client';
import Image from "next/image";
import { ShieldCheck, Award, HeartHandshake, Microscope } from "lucide-react";

const brandPillars = [
  {
    icon: Award,
    title: "Clinical Perfectionists",
    desc: "Directed by certified specialists, applying microscopic dentistry, high-magnification loupes, and meticulous anatomical sculpting to every dental restoration.",
  },
  {
    icon: ShieldCheck,
    title: "German-Sterile Autoclaves",
    desc: "Infection control complies with international European standard EN 13060. We use Class-B fractional vacuum autoclaves for absolute biological safety of all instruments.",
  },
  {
    icon: Microscope,
    title: "Ultra-Low Radiation Imaging",
    desc: "Equipped with state-of-the-art digital radiography. High-sensitivity silicon digital sensors capture structural micro-fractures using 90% less radiation than conventional film.",
  },
  {
    icon: HeartHandshake,
    title: "Gentle Dental Protocol",
    desc: "We recognize dental anxiety. Our practice employs neuro-comfort local anesthesia blocks, customizable relaxing ambient tracks, and slow-infusion anesthesia delivery techniques.",
  },
];

const statistics = [
  { value: "114+", label: "Verified 5-Star Reviews", sub: "Google Validated" },
  { value: "1,200+", label: "Successful Procedures", sub: "Root Canals & Fillings" },
  { value: "7 Days", label: "Active Clinical Service", sub: "No Days Off" },
  { value: "100%", label: "UMDPC Certified", sub: "Licensed Practitioners" },
];

export default function About() {
  return (
    <div id="premium-about-us" className="bg-white">
      
      {/* Editorial Hero Banner */}
      <div className="relative min-h-[60vh] flex items-end lg:items-center border-b border-gray-200">
        {/* Full Bleed Background Image */}
        <div className="absolute inset-0 z-0">
          <Image src="/dental_team_photo.png" alt="Clinical Team" fill className="object-cover" priority />
        </div>

        {/* Content Box Overlay */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-16 pb-12 pt-48 lg:py-16">
          <div className="max-w-3xl bg-white p-8 sm:p-12 border border-gray-200 shadow-xl">
            <div className="mb-6">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">
                Executive Team &amp; Facilities
              </span>
            </div>

            <h1 className="font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.0] tracking-tighter text-gray-900 mb-6">
              An Architectural Landmark for<br />
              <span className="text-[#17B8C9]">Elite Dental Care</span>
            </h1>
            
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              We combine pristine five-star medical standards with the responsive care of a premier health network — delivered in our state-of-the-art facility on the 3rd floor of Ham Shopping Mall.
            </p>
          </div>
        </div>
      </div>

      {/* Structured Stats Strip */}
      <div className="bg-white border-b border-gray-200">
        <div className="w-full px-4 sm:px-8 lg:px-16 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {statistics.map((stat, i) => (
            <div key={i} className="py-12 px-6">
              <span className="block text-4xl font-black text-[#17B8C9] tracking-tighter">{stat.value}</span>
              <span className="block text-sm font-bold text-gray-900 mt-2 uppercase tracking-widest">{stat.label}</span>
              <span className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mt-1">{stat.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Doctor Profile Section */}
      <div className="w-full px-4 sm:px-8 lg:px-16 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Doctor Image - Strict Geometry */}
          <div className="relative aspect-[3/4] w-full max-w-md bg-gray-100 border border-gray-200 p-2">
            <div className="relative w-full h-full overflow-hidden">
              <Image 
                src="/dr_raymond_portrait.png" 
                alt="Dr. Raymond Kakonge" 
                fill 
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              />
            </div>
            {/* Architectural Accent */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-[#17B8C9] -z-10" />
          </div>

          {/* Profile Text */}
          <div className="space-y-8">
            <div className="border-l-2 border-[#17B8C9] pl-6">
              <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Dr. Raymond Kakonge</h2>
              <p className="text-sm font-mono text-[#0F9CAD] font-bold uppercase tracking-widest">
                Lead Dental Consultant · BDS (MUK)
              </p>
            </div>

            <div className="space-y-6 text-gray-600 font-light text-lg leading-relaxed">
              <p>
                Dr. Raymond Kakonge is a premier restorative and cosmetic dentist operating out of Kampala. With extensive training from Makerere University (MUK), he has built a reputation for meticulous, pain-free dental interventions.
              </p>
              <p>
                His clinical philosophy marries rigorous medical evidence with an artist's eye for dental aesthetics. Dr. Kakonge specializes in complex root canal therapies, full-mouth rehabilitations, and high-end cosmetic alignment.
              </p>
              <p>
                Under his leadership, The Hub Dental Clinic operates strictly above standard Ugandan medical protocols, frequently updating equipment and procedures to match European and American dental association guidelines.
              </p>
            </div>

            <div className="pt-8 border-t border-gray-200">
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest mb-4">Core Competencies</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                {[
                  "Minimally Invasive Dental Therapies",
                  "Uganda Dental Association Executive",
                  "Dental Fear Management Expert",
                  "Advanced Endodontics"
                ].map((cred, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                    <span className="w-1 h-1 bg-[#17B8C9]" />
                    {cred}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Clinical Standards Grid */}
      <div className="bg-[#F0FAFB] py-24 border-t border-gray-200">
        <div className="w-full px-4 sm:px-8 lg:px-16">
          <div className="max-w-2xl mb-16">
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter mb-4">Clinical Facility Standards</h2>
            <p className="text-gray-500 text-lg font-light">
              We invest heavily in the unseen infrastructure of our practice—sterilization, imaging, and materials—to ensure flawless outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {brandPillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div key={i} className="bg-white border border-gray-200 p-8 hover:border-[#17B8C9] transition-colors rounded-none">
                  <div className="w-12 h-12 bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-900 mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-gray-900 mb-3">{pillar.title}</h3>
                  <p className="text-gray-500 font-light leading-relaxed text-sm">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
