'use client';
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Star, ChevronRight, Phone } from "lucide-react";
import { CLINIC_INFO, TESTIMONIALS } from "../data";

interface HeroProps {
  onOpenBooking: () => void;
  onGoToPortal: () => void;
  onGoToServices: () => void;
}

function GoogleIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

const extendedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

export default function Hero({ onOpenBooking, onGoToPortal }: HeroProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const posRef = useRef(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const step = () => {
      if (!isPaused && el) {
        posRef.current += 0.5;
        if (posRef.current >= el.scrollWidth / 3) posRef.current = 0;
        el.scrollLeft = posRef.current;
      }
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [isPaused]);

  return (
    <div id="hero-section" className="bg-white">
      {/* Editorial Hero Layout */}
      <div className="relative min-h-[85vh] flex items-end lg:items-center">
        {/* Full Bleed Background Image */}
        <div className="absolute inset-0 z-0">
          <Image src="/dental_clinic_hero.png" alt="The Hub Dental Clinic" fill className="object-cover" priority />
        </div>

        {/* Content Box Overlay */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-16 pb-12 pt-16 sm:pt-24 lg:py-24">
          <div className="max-w-2xl bg-white p-8 sm:p-12 border border-gray-200 shadow-2xl">
            <div className="mb-6">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">
                The Hub Dental Clinic | Est. 2024
              </span>
            </div>

            <h1 className="font-black text-5xl sm:text-6xl lg:text-[5rem] leading-[1.0] tracking-tighter text-gray-900 mb-6">
              Clinical<br />
              Excellence.
            </h1>
            
            <p className="text-gray-600 text-lg sm:text-xl font-light leading-relaxed mb-10">
              High-end dental care delivered in a state-of-the-art clinical suite. Located on the 3rd floor of Ham Shopping Mall, Kampala.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 bg-[#17B8C9] hover:bg-[#0F9CAD] text-white font-bold text-sm uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-3 rounded-none"
              >
                Schedule Visit
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => window.location.href = `tel:${CLINIC_INFO.phone}`}
                className="px-8 py-4 bg-gray-900 hover:bg-black text-white font-bold text-sm uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-3 rounded-none"
              >
                <Phone className="w-4 h-4" />
                Contact Desk
              </button>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-between">
               <button onClick={onGoToPortal} className="text-[#0F9CAD] font-bold text-sm uppercase tracking-widest cursor-pointer hover:text-[#17B8C9] flex items-center gap-2">
                 Patient Portal Access <ChevronRight className="w-4 h-4" />
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Statistics */}
      <div className="border-b border-gray-200 bg-white">
        <div className="w-full px-4 sm:px-8 lg:px-16 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {[
            { value: "114+", label: "Verified 5-Star Reviews" },
            { value: "1,200+", label: "Successful Procedures" },
            { value: "7 Days", label: "Active Clinical Service" },
            { value: "100%", label: "UMDPC Certified" },
          ].map((stat, idx) => (
            <div key={idx} className="py-12 px-6 text-center">
              <span className="block text-4xl font-black text-gray-900 tracking-tighter">{stat.value}</span>
              <span className="block text-xs font-mono text-gray-500 uppercase tracking-widest mt-2">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Strip */}
      <div className="bg-[#F0FAFB] py-12">
        <div className="w-full px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h2 className="text-gray-900 font-black text-3xl tracking-tight">Clinical Outcomes</h2>
            <p className="text-gray-500 text-sm mt-1">Patient experiences and verified reviews.</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-2 border border-gray-200 bg-white px-4 py-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#17B8C9] text-[#17B8C9]" />
            ))}
            <span className="text-gray-900 text-xs font-bold uppercase tracking-widest ml-2">4.8 Google Rating</span>
          </div>
        </div>

        <div className="relative pb-4">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F0FAFB] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F0FAFB] to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-hidden px-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {extendedTestimonials.map((t, idx) => (
              <div
                key={`${t.id}-${idx}`}
                className="flex-shrink-0 w-96 bg-white border border-gray-200 p-8 flex flex-col justify-between rounded-none shadow-sm"
                style={{ minWidth: "380px", height: "240px" }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <GoogleIcon size={20} />
                    <div className="flex gap-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-900 text-lg leading-snug line-clamp-3 font-medium">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 mt-4 border-t border-gray-100">
                  <div className="w-10 h-10 bg-gray-100 flex items-center justify-center text-sm font-black text-gray-900 rounded-none border border-gray-200">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm font-bold">{t.author}</p>
                    <p className="text-gray-500 text-[10px] font-mono uppercase tracking-wider">{t.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
