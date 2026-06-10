import React, { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { CLINIC_INFO } from "../data";
import Logo from "./Logo";

interface HeaderProps {
  activeTab: "home" | "services" | "portal" | "about" | "contact";
  setActiveTab: (tab: "home" | "services" | "portal" | "about" | "contact") => void;
  onOpenBooking: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "about", label: "About Us" },
    { id: "contact", label: "Contact Us" },
    { id: "portal", label: "Patient Portal" },
  ] as const;

  const handleNavClick = (id: "home" | "services" | "portal" | "about" | "contact") => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-sm border-b border-gray-200 py-3"
          : "bg-white border-b border-gray-200 py-4"
      }`}
    >
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div id="brand-logo" className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick("home")}>
            <Logo size="sm" variant="horizontal" />
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-0">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-5 py-2.5 text-sm font-semibold transition-all border-b-2 cursor-pointer ${
                    isActive
                      ? "border-[#17B8C9] text-[#0F9CAD] bg-[#17B8C9]/5"
                      : "border-transparent text-gray-600 hover:text-[#17B8C9]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Phone + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              id="header-call-btn"
              href={`tel:${CLINIC_INFO.phone}`}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-sm text-gray-700 hover:border-[#17B8C9] hover:text-[#0F9CAD] transition-colors font-medium"
            >
              <Phone className="w-4 h-4" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <button
              id="header-booking-btn"
              onClick={onOpenBooking}
              className="px-5 py-2.5 bg-[#17B8C9] text-white hover:bg-[#0F9CAD] text-sm font-bold transition-colors cursor-pointer"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-2">
            <a href={`tel:${CLINIC_INFO.phone}`} className="p-2 text-[#0F9CAD] border border-[#17B8C9]/30" title="Call Clinic">
              <Phone className="w-5 h-5" />
            </a>
            <button id="hamburger-menu" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-gray-600 border border-gray-200 cursor-pointer">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`md:hidden fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Drawer */}
      <div 
        id="mobile-drawer" 
        className={`md:hidden fixed top-0 left-0 bottom-0 w-[80vw] max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <Logo size="xs" variant="horizontal" />
          <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-gray-500 hover:bg-gray-50 rounded-full cursor-pointer">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 text-base font-semibold border-l-4 transition-all cursor-pointer ${
                  isActive ? "border-[#17B8C9] text-[#0F9CAD] bg-[#17B8C9]/5" : "border-transparent text-gray-700"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-6 mt-6 border-t border-gray-100 space-y-3">
            <button id="mobile-drawer-booking-btn" onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }} className="w-full py-3.5 bg-[#17B8C9] text-white font-bold text-center block cursor-pointer">
              Book Appointment
            </button>
            <a id="mobile-drawer-call-btn" href={`tel:${CLINIC_INFO.phone}`} className="w-full py-3.5 border border-gray-200 text-gray-700 font-semibold text-center flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Call {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
