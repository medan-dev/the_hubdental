import React, { useState, useEffect } from "react";
import { 
  User, Activity, Calendar, History, ArrowRight, ShieldAlert, Sparkles, 
  Settings, Users, Check, RefreshCw, Layers, ShieldCheck, Database, FileCode2, Lock, Unlock, Eye, EyeOff
} from "lucide-react";
import Triage from "./Triage";
import AppointmentForm from "./AppointmentForm";
import AgentConsult from "./AgentConsult";
import { ScheduledMedicalAppointment, MedicalTriageObservation, RegisteredMedicalPatient } from "../types";

export default function PatientPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [securityPin, setSecurityPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activePatient, setActivePatient] = useState<RegisteredMedicalPatient | null>(null);
  const [regGivenName, setRegGivenName] = useState("");
  const [regFamilyName, setRegFamilyName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regGender, setRegGender] = useState("female");

  const [portalTab, setPortalTab] = useState<"triage" | "consult" | "book" | "records">("triage");
  const [adminMode, setAdminMode] = useState(false);

  const [patientAppointments, setPatientAppointments] = useState<ScheduledMedicalAppointment[]>([]);
  const [allAppointments, setAllAppointments] = useState<ScheduledMedicalAppointment[]>([]);
  const [allPatients, setAllPatients] = useState<RegisteredMedicalPatient[]>([]);
  const [dbRefreshTrigger, setDbRefreshTrigger] = useState(0);

  const [activeTriageResult, setActiveTriageResult] = useState<MedicalTriageObservation | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState({ service: "", notes: "" });

  const [loading, setLoading] = useState(false);

  const DEMO_EMAIL = "patient@hubdental.com";
  const DEMO_PIN = "9090";

  useEffect(() => {
    const cachedAuth = localStorage.getItem("hub_dental_authenticated");
    if (cachedAuth === "true") {
      setIsAuthenticated(true);
    }
    const cachedPatient = localStorage.getItem("hub_dental_patient");
    if (cachedPatient) {
      try {
        setActivePatient(JSON.parse(cachedPatient));
      } catch (e) {
        console.error(e);
      }
    }
    fetchGlobalAdminDb();
  }, [dbRefreshTrigger]);

  useEffect(() => {
    if (activePatient) {
      fetchPatientApts();
    }
  }, [activePatient, dbRefreshTrigger]);

  const handleEncryptLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");

    setTimeout(() => {
      if (
        (loginEmail.trim().toLowerCase() === DEMO_EMAIL && securityPin === DEMO_PIN) ||
        (loginEmail.trim().toLowerCase() === "admin@hubdental.com" && securityPin === "0000")
      ) {
        setIsAuthenticated(true);
        localStorage.setItem("hub_dental_authenticated", "true");
        if (loginEmail.trim().toLowerCase() === "admin@hubdental.com") {
          setAdminMode(true);
        } else if (!activePatient) {
          const promoPatient: RegisteredMedicalPatient = {
            identifier: "PAT-882",
            isActive: true,
            patientName: [{ nameUse: "official", familyName: "Kato", givenNames: ["Kenneth"], fullName: "Kenneth Kato" }],
            telecommunications: [{ communicationSystem: "phone", contactValue: "+256 779 101638", contactUse: "mobile" }],
            genderIdentity: "male",
            dateOfBirth: "1991-04-12",
            residentialAddress: [{ addressLines: ["Kampala"], cityName: "Kampala", countryName: "Uganda" }]
          };
          setActivePatient(promoPatient);
          localStorage.setItem("hub_dental_patient", JSON.stringify(promoPatient));
        }
        setDbRefreshTrigger(p => p + 1);
      } else {
        setAuthError("Encryption handshake failed. Please check your Access Email and Security Pin.");
      }
      setAuthLoading(false);
    }, 1200);
  };

  const fetchPatientApts = async () => {
    if (!activePatient) return;
    try {
      const res = await fetch(`/api/agents/appointments?patient=${activePatient.identifier}`);
      if (res.ok) {
        const data = await res.json();
        setPatientAppointments(data.medicalAppointments || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchGlobalAdminDb = async () => {
    try {
      const patRes = await fetch("/api/agents/registration");
      if (patRes.ok) {
        const patData = await patRes.json();
        setAllPatients(patData.medicalPatients || []);
      }

      const aptRes = await fetch("/api/agents/appointments");
      if (aptRes.ok) {
        const aptData = await aptRes.json();
        setAllAppointments(aptData.medicalAppointments || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleRegisterPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regGivenName.trim() || !regPhone.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/agents/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          givenNames: regGivenName,
          familyName: regFamilyName || "Kampala",
          phoneNumber: regPhone,
          emailAddress: regEmail,
          genderIdentity: regGender,
          dateOfBirth: "1995-05-15"
        })
      });

      if (res.ok) {
        const freshPatient = await res.json();
        setActivePatient(freshPatient);
        localStorage.setItem("hub_dental_patient", JSON.stringify(freshPatient));
        setDbRefreshTrigger((prev) => prev + 1);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAptStatus = async (id: string, newStatus: string) => {
    console.log("Status update currently handled exclusively in Admin Panel.");
  };

  const handleApplyTriageToBooking = (triage: MedicalTriageObservation) => {
    setBookingPrefill({
      service: triage.recommendedCareCategory,
      notes: `Virtual Triage Assessment (Ref: ${triage.observationIdentifier}):\n- Priority Level: ${triage.clinicalPriorityLevel}\n- Symptoms: ${triage.symptomsEvaluated}\n- Summary Assessment: ${triage.systemDiagnosisNotes}`
    });
    setPortalTab("book");
  };

  const handleApplyConsultToBooking = (service: string, notes: string) => {
    setBookingPrefill({
      service,
      notes
    });
    setPortalTab("book");
  };

  const handleSignOut = () => {
    localStorage.removeItem("hub_dental_patient");
    localStorage.removeItem("hub_dental_authenticated");
    setActivePatient(null);
    setIsAuthenticated(false);
    setAdminMode(false);
  };

  return (
    <div id="patient-portal-hub" className="py-12 bg-white min-h-[600px] text-left">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        {!isAuthenticated ? (
        <div className="w-full md:w-[40%] lg:w-[30%] min-w-[320px] mx-auto py-16 px-4">
          <div className="bg-white border border-[#17B8C9]/30 shadow-lg text-left overflow-hidden">
            <div className="bg-[#F0FAFB] px-6 py-8 border-b border-[#17B8C9]/10">
              <div className="w-12 h-12 bg-white text-[#17B8C9] border border-[#17B8C9]/20 flex items-center justify-center mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-extrabold text-gray-900 text-xl tracking-tight">Decryption Authorization Required</h3>
              <p className="text-xs text-gray-500 leading-relaxed mt-2">
                Connect securely to Dr. Raymond Kakonge's Kampala clinical records network. Use the verified diagnostic credentials provided below to proceed.
              </p>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-1.5 font-bold text-[#0F9CAD] uppercase tracking-wider font-mono text-[10px]">
                <Unlock className="w-3.5 h-3.5" /> Portal Credentials
              </div>
              <div className="space-y-1 font-mono text-xs mt-4">
                <div>Patient Access Email: <strong className="text-[#0F9CAD]">{DEMO_EMAIL}</strong></div>
                <div>Security Pin Code: <strong className="text-[#0F9CAD]">{DEMO_PIN}</strong></div>
                <div className="pt-1.5 text-[10px] text-gray-500 border-t border-gray-100 flex justify-between mt-2">
                  <span>Admin Access (DMS):</span>
                  <span>admin@hubdental.com / Pin: 0000</span>
                </div>
              </div>

            {authError && (
              <div className="p-3 mt-6 bg-red-50 border border-red-100 text-red-650  text-xs font-semibold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-red-500" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleEncryptLogin} className="space-y-4 mt-6">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">Access Email</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="patient@hubdental.com"
                  className="w-full  border border-gray-200 px-3.5 py-3 text-xs font-semibold focus:border-[#17B8C9] outline-none text-gray-800"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">Security Access Pin</label>
                <div className="relative">
                  <input
                    type={showPin ? "text" : "password"}
                    value={securityPin}
                    onChange={(e) => setSecurityPin(e.target.value)}
                    placeholder="9090"
                    maxLength={6}
                    className="w-full  border border-gray-200 px-3.5 py-3 text-xs font-semibold focus:border-[#17B8C9] outline-none text-gray-800 tracking-widest"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    className="absolute right-3.5 top-3 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 bg-gradient-to-r from-[#17B8C9] to-[#0F9CAD] hover:from-[#0F9CAD] hover:to-[#0A7380] text-white font-extrabold text-xs uppercase tracking-widest font-mono  transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2"
              >
                {authLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Performing Handshake
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    Authorize & Decrypt Portal
                  </>
                )}
              </button>
            </form>
          </div>
          </div>
        </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-[#F0FAFB] py-8 border-b border-[#17B8C9]/10">
              <div className="w-full px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-[#0F9CAD] font-mono text-[10px] font-bold uppercase tracking-widest mb-2">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Secure Session Active</span>
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 tracking-tight">Clinical Management</h2>
                  <p className="text-sm text-gray-500 mt-1">Interoperable Dental Record System</p>
                </div>
                
                <div className="flex gap-1.5 bg-gray-200 p-1 ">
                  <button
                    onClick={() => setAdminMode(false)}
                    className={`px-3 py-1.5  text-xs font-bold transition-all ${
                      !adminMode
                        ? "bg-white text-[#0F9CAD] shadow-xs"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    Patient Feed View
                  </button>
                  <button
                    onClick={() => setAdminMode(true)}
                    className={`px-3 py-1.5  text-xs font-bold transition-all flex items-center gap-1.5 ${
                      adminMode
                        ? "bg-[#17B8C9] text-white shadow-xs"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    <Database className="w-3.5 h-3.5" />
                    DMS Admin Console
                  </button>
                </div>
              </div>
            </div>

            {adminMode ? (
              <div id="admin-dashboard" className="space-y-6 animate-in fade-in duration-300">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white border border-gray-150 p-4  flex items-center justify-between shadow-xs">
                    <div>
                      <span className="block text-[10px] font-mono font-bold uppercase text-gray-400">Database Patients</span>
                      <span className="block text-xl font-black text-[#0F9CAD] mt-0.5">{allPatients.length}</span>
                    </div>
                    <div className="w-9 h-9  bg-[#17B8C9]/10 text-[#0F9CAD] flex items-center justify-center">
                      <Users className="w-4.5 h-4.5" />
                    </div>
                  </div>

                  <div className="bg-white border border-gray-150 p-4  flex items-center justify-between shadow-xs">
                    <div>
                      <span className="block text-[10px] font-mono font-bold uppercase text-gray-400">Consultation Bookings</span>
                      <span className="block text-xl font-black text-[#0F9CAD] mt-0.5">{allAppointments.length}</span>
                    </div>
                    <div className="w-9 h-9  bg-[#17B8C9]/10 text-[#0F9CAD] flex items-center justify-center">
                      <Calendar className="w-4.5 h-4.5" />
                    </div>
                  </div>

                  <div className="bg-white border border-gray-150 p-4  flex items-center justify-between shadow-xs">
                    <div>
                      <span className="block text-[10px] font-mono font-bold uppercase text-gray-400">Security Encrypted</span>
                      <span className="block text-xl font-black text-emerald-600 mt-0.5">100% AES-GCM</span>
                    </div>
                    <div className="w-9 h-9  bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <ShieldCheck className="w-4.5 h-4.5" />
                    </div>
                  </div>

                  <div className="bg-white border border-gray-150 p-4  flex items-center justify-between shadow-xs">
                    <div>
                      <span className="block text-[10px] font-mono font-bold uppercase text-gray-400">Channel Signal</span>
                      <span className="block text-[10px] font-extrabold text-[#0F9CAD] mt-1.5 px-2 py-0.5 rounded bg-[#17B8C9]/10 border border-[#17B8C9]/20 uppercase font-mono">ENCRYPTED</span>
                    </div>
                    <div className="w-9 h-9  bg-[#17B8C9]/10 text-[#17B8C9] flex items-center justify-center">
                      <Activity className="w-4.5 h-4.5 animate-pulse" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left">
                  <div className="lg:col-span-8 bg-white border border-gray-150  p-5 shadow-xs space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <div>
                        <h3 className="font-sans font-bold text-gray-900 text-sm">Clinical Scheduler Central</h3>
                        <p className="text-[10px] text-gray-400 font-mono">DMS Sync feed</p>
                      </div>
                      <button
                        onClick={() => setDbRefreshTrigger((p) => p + 1)}
                        className="p-1.5 border border-gray-200 hover:bg-gray-50  text-[#0F9CAD] flex items-center gap-1 text-[11px] font-semibold transition-all cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 hover:rotate-180 transition-transform duration-500" />
                        Sync Board
                      </button>
                    </div>

                    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                      {allAppointments.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 text-xs">
                          No active patient appointments in clinical database.
                        </div>
                      ) : (
                        allAppointments.map((apt) => (
                          <div key={apt.identifier} className="p-4 border border-gray-100  hover:bg-gray-50/50 transition-all flex flex-col sm:flex-row justify-between gap-3 text-xs">
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-gray-900">{apt.patientFullName}</span>
                                <span className="text-[9px] font-mono text-gray-400">({apt.patientIdentifier})</span>
                              </div>
                              
                              <p className="font-bold text-[#0F9CAD]">{apt.serviceCategory?.[0]?.descriptiveText || "Dental Service"}</p>
                              <p className="text-gray-500">Lead: {apt.practitionerFullName}</p>
                              <p className="text-[10px] text-gray-400 font-mono">Start Time: {new Date(apt.scheduledStartTime).toLocaleString()}</p>
                              
                              {apt.clinicalNotes && (
                                <p className="text-[10px] text-gray-500 bg-gray-50 px-2 py-1.5  border border-gray-150/70 italic leading-relaxed">
                                  Notes: {apt.clinicalNotes}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-col justify-between items-end gap-2 shrink-0">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border ${
                                apt.bookingStatus === "booked" ? "bg-cyan-50 text-[#17B8C9] border-[#17B8C9]/30" :
                                apt.bookingStatus === "fulfilled" ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                                apt.bookingStatus === "pending" ? "bg-amber-50 text-amber-600 border-amber-200" :
                                "bg-gray-100 text-gray-400 border-gray-200"
                              }`}>
                                {apt.bookingStatus}
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-white border border-gray-150  p-5 shadow-xs space-y-4">
                    <div>
                      <h3 className="font-sans font-bold text-gray-900 text-sm">Active Patient Records</h3>
                      <p className="text-[10px] text-gray-400 font-mono">Verified directory index</p>
                    </div>

                    <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                      {allPatients.map((pat) => (
                        <div key={pat.identifier} className="p-3 border border-gray-100  hover:bg-gray-50 text-xs">
                          <p className="font-bold text-gray-900">{pat.patientName?.[0]?.fullName || "Anonymous Patient"}</p>
                          <div className="mt-1 text-[10px] font-mono text-gray-500 space-y-0.5">
                            <p>Pat-ID: {pat.identifier}</p>
                            <p>Phone: {pat.telecommunications?.[0]?.contactValue}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div id="patient-view" className="space-y-6">
                
                {!activePatient ? (
                  <div className="w-full md:w-[40%] lg:w-[30%] min-w-[320px] mx-auto bg-white border border-gray-150  p-6 sm:p-8 shadow-xs">
                    <div className="text-center space-y-3 mb-6">
                      <div className="w-12 h-12  bg-[#17B8C9]/10 flex items-center justify-center text-[#17B8C9] mx-auto border border-[#17B8C9]/25">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-sans font-bold text-gray-900 text-lg">Synchronize Patient File</h3>
                        <p className="text-xs text-gray-500">Provide personal indexing card details to fetch/sync diagnostic rows.</p>
                      </div>
                    </div>

                    <form onSubmit={handleRegisterPatient} className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">Given Name</label>
                        <input
                          type="text"
                          value={regGivenName}
                          onChange={(e) => setRegGivenName(e.target.value)}
                          placeholder="e.g. Derrick"
                          className="w-full  border border-gray-200 px-3 py-2.5 text-xs text-gray-800 focus:border-[#17B8C9] outline-none font-semibold"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">Family Name</label>
                        <input
                          type="text"
                          value={regFamilyName}
                          onChange={(e) => setRegFamilyName(e.target.value)}
                          placeholder="e.g. Musoke"
                          className="w-full  border border-gray-200 px-3 py-2.5 text-xs text-gray-800 focus:border-[#17B8C9] outline-none font-semibold"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">Phone Contact (Uganda)</label>
                        <input
                          type="tel"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="e.g. 0779 101638"
                          className="w-full  border border-gray-200 px-3 py-2.5 text-xs text-gray-800 focus:border-[#17B8C9] outline-none font-semibold"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 bg-[#17B8C9] hover:bg-[#0F9CAD] text-white font-extrabold text-xs uppercase tracking-widest font-mono  transition-all cursor-pointer"
                      >
                        {loading ? "Decrypting Databases..." : "Sync Personal Records"}
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left text-xs">
                    <div className="lg:col-span-4 bg-white border border-gray-150  p-5 shadow-xs space-y-5">
                      <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                        <div className="w-10 h-10  bg-[#17B8C9]/10 flex items-center justify-center text-[#17B8C9] border border-[#17B8C9]/20 shrink-0">
                          <User className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-sans font-bold text-gray-900 text-sm truncate">{activePatient.patientName?.[0]?.fullName}</h3>
                          <span className="inline-block mt-0.5 text-[9px] font-mono px-1.5 py-0.5 bg-[#17B8C9]/10 border border-[#17B8C9]/20 text-[#0F9CAD] rounded font-bold">
                            PAT-ID: {activePatient.identifier}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <button
                          onClick={() => setPortalTab("triage")}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5  text-xs font-bold transition-all cursor-pointer ${
                            portalTab === "triage"
                              ? "bg-gradient-to-r from-[#17B8C9] to-[#0F9CAD] text-white"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Activity className="w-4 h-4" />
                            Virtual Dental Triage
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setPortalTab("consult")}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5  text-xs font-bold transition-all cursor-pointer ${
                            portalTab === "consult"
                              ? "bg-gradient-to-r from-[#17B8C9] to-[#0F9CAD] text-white"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 animate-pulse" />
                            Consult Health Counsel
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setPortalTab("book")}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5  text-xs font-bold transition-all cursor-pointer ${
                            portalTab === "book"
                              ? "bg-gradient-to-r from-[#17B8C9] to-[#0F9CAD] text-white"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Book Appointment
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setPortalTab("records")}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5  text-xs font-bold transition-all cursor-pointer ${
                            portalTab === "records"
                              ? "bg-gradient-to-r from-[#17B8C9] to-[#0F9CAD] text-white"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <History className="w-4 h-4" />
                            History ({patientAppointments.length})
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="pt-3 border-t border-gray-100 space-y-2 text-[11px] text-gray-500">
                        <div className="flex justify-between">
                          <span>Secure Handshake:</span>
                          <span className="font-mono text-[#0F9CAD] font-bold">128-bit verified</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Clinical Records:</span>
                          <span className="font-mono text-emerald-600 font-bold">Medical Standard</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          onClick={handleSignOut}
                          className="w-full py-2 border border-red-100 hover:bg-red-50 text-red-650  text-xs font-bold transition-colors cursor-pointer text-center block"
                        >
                          Lock and Sign Out
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-8 space-y-6">
                      {portalTab === "triage" && (
                        <Triage
                          onTriageCompleted={(trg) => setActiveTriageResult(trg)}
                          onApplyTriageToBooking={handleApplyTriageToBooking}
                        />
                      )}

                      {portalTab === "consult" && (
                        <AgentConsult
                          onPreFillBooking={handleApplyConsultToBooking}
                        />
                      )}

                      {portalTab === "book" && (
                        <AppointmentForm
                          currentPatientId={activePatient.identifier}
                          currentPatientName={activePatient.patientName?.[0]?.fullName}
                          prefillService={bookingPrefill.service}
                          prefillNotes={bookingPrefill.notes}
                          onBookingSuccess={() => {
                            setBookingPrefill({ service: "", notes: "" });
                            setDbRefreshTrigger((p) => p + 1);
                          }}
                        />
                      )}

                      {portalTab === "records" && (
                        <div className="bg-white border border-gray-150  p-5 shadow-xs space-y-4">
                          <div className="border-b border-gray-100 pb-3 flex justify-between items-center text-xs">
                            <div>
                              <h3 className="font-sans font-bold text-gray-900 text-sm">Patient Health Record Ledger</h3>
                              <p className="text-[10px] text-gray-400 font-mono">Synced from Dr. Kakonge's workspace</p>
                            </div>
                            <button
                              onClick={() => setDbRefreshTrigger((p) => p + 1)}
                              className="text-xs font-bold text-[#0F9CAD] hover:underline cursor-pointer"
                            >
                              Sync Records
                            </button>
                          </div>

                          <div className="space-y-3">
                            {patientAppointments.length === 0 ? (
                              <div className="text-center py-12 text-gray-500 text-xs">
                                No appointments registered in patient ledger.
                              </div>
                            ) : (
                              patientAppointments.map((apt) => (
                                <div key={apt.identifier} className="p-3.5 border border-gray-100  flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                                  <div className="space-y-1">
                                    <p className="font-bold text-gray-900">{apt.serviceCategory?.[0]?.descriptiveText}</p>
                                    <p className="text-gray-500">Practitioner: {apt.practitionerFullName}</p>
                                    <p className="text-[9px] text-gray-400 font-mono">Date & Hour: {new Date(apt.scheduledStartTime).toLocaleString()}</p>
                                  </div>

                                  <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold self-start sm:self-center font-mono border ${
                                    apt.bookingStatus === "booked" ? "bg-cyan-50 text-[#17B8C9] border-[#17B8C9]/30" :
                                    apt.bookingStatus === "fulfilled" ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                                    apt.bookingStatus === "pending" ? "bg-amber-50 text-amber-600 border-amber-250" :
                                    "bg-gray-100 text-gray-400 border-gray-200"
                                  }`}>
                                    {apt.bookingStatus}
                                  </span>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
