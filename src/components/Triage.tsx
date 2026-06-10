import { useState } from "react";
import { MedicalTriageObservation } from "../types";
import { Sparkles, Activity, ShieldAlert, CheckCircle, Code, HelpCircle, Loader2, ArrowRight } from "lucide-react";

interface TriageProps {
  onTriageCompleted: (result: MedicalTriageObservation) => void;
  onApplyTriageToBooking: (result: MedicalTriageObservation) => void;
}

export default function Triage({ onTriageCompleted, onApplyTriageToBooking }: TriageProps) {
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [triageResult, setTriageResult] = useState<MedicalTriageObservation | null>(null);
  const [showFhirInspector, setShowFhirInspector] = useState(false);

  const sampleSymptoms = [
    "Severe throbbing toothache on my left side, keeps me awake at night",
    "Gums bleed whenever I brush, and Molars feel a bit sensitive to cold",
    "Chipped my front tooth riding a boda-boda in Kampala of old",
    "Want to check if I am eligible for dental whitening or alignment teeth"
  ];

  const handleRunTriage = async (symptomsText: string) => {
    if (!symptomsText.trim()) return;

    setLoading(true);
    setTriageResult(null);
    setLoadingStep(0);

    const steps = [
      "Ingesting symptom string into the secure registry pipeline...",
      "Mapping symptoms to Medical Dictionary...",
      "Generating clinical severity level and priority...",
      "Structuring Observation payload..."
    ];

    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    try {
      const response = await fetch("/api/agents/triage-and-vitals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ patientSymptoms: symptomsText })
      });

      if (!response.ok) {
        throw new Error("Triage failed.");
      }

      const data = (await response.json()) as MedicalTriageObservation;
      
      setTimeout(() => {
        setTriageResult(data);
        onTriageCompleted(data);
        setLoading(false);
        clearInterval(interval);
      }, 2500);

    } catch (err) {
      console.error(err);
      setLoading(false);
      clearInterval(interval);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Emergency":
        return "bg-red-50 text-red-700 border-red-200";
      case "Urgent":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-[#17B8C9]/10 text-[#0F9CAD] border-[#17B8C9]/35";
    }
  };

  const getPriorityBadgeText = (priority: string) => {
    switch (priority) {
      case "Emergency":
        return "RED EMERGENCY - Immediate help";
      case "Urgent":
        return "YELLOW URGENT - Next 24 hours";
      default:
        return "GREEN ROUTINE - Schedule at leisure";
    }
  };

  return (
    <div id="triage-component" className="bg-white  border border-gray-250 p-5 sm:p-6 shadow-xs text-left">
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8  bg-[#17B8C9]/10 flex items-center justify-center text-[#17B8C9] border border-[#17B8C9]/25 shrink-0">
            <Activity className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="font-sans font-bold text-gray-950 text-base">Virtual Dental Triage Assistant</h3>
            <p className="text-[10px] font-mono text-gray-400">Secure Protocol • Standard Interoperability</p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          Describe any toothaches, gum issues, or inquiries below. Our digital practitioner engine categorizes your case based on Kampala clinical emergency guidelines and prepares an automated pre-booking triage report.
        </p>

        {/* Input Text Area */}
        <div className="space-y-1.5 pt-1 text-xs">
          <label className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">
            Describe what you are feeling
          </label>
          <textarea
            id="triage-input"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="e.g., I have a throbbing pain in my upper molar that gets worse when drinking warm coffee. Gums are slightly bleeding."
            className="w-full h-28  border border-gray-200 p-3 text-xs focus:border-[#17B8C9] outline-none transition-all resize-none text-gray-800 font-medium"
            disabled={loading}
          />
        </div>

        {/* Suggested presets */}
        {!loading && !triageResult && (
          <div className="space-y-2">
            <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">Or Select a Common Scenario:</span>
            <div className="flex flex-wrap gap-1.5">
              {sampleSymptoms.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => setSymptoms(sample)}
                  className="px-2.5 py-1.5 bg-[#17B8C9]/5 hover:bg-[#17B8C9]/10  text-[11px] text-[#0F9CAD] text-left transition-colors border border-gray-150 font-semibold cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        {!loading && (
          <button
            id="triage-submit"
            onClick={() => handleRunTriage(symptoms)}
            disabled={!symptoms.trim()}
            className={`w-full py-3.5  font-bold text-xs uppercase tracking-widest font-mono flex items-center justify-center gap-2 transition-all cursor-pointer ${
              symptoms.trim()
                ? "bg-[#17B8C9] hover:bg-[#0F9CAD] text-white"
                : "bg-gray-150 text-gray-400 cursor-not-allowed"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Analyze My Symptoms Now
          </button>
        )}

        {/* Loading State with milestones */}
        {loading && (
          <div className="p-6 border border-gray-150  bg-gray-50 flex flex-col items-center text-center space-y-3 animate-pulse">
            <Loader2 className="w-6 h-6 text-[#17B8C9] animate-spin" />
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-gray-800">Processing Diagnostic Pipeline</p>
              <p className="text-[10px] text-gray-400 font-mono">
                {loadingStep === 0 && "Ingesting symptom string into the secure registry pipeline..."}
                {loadingStep === 1 && "Mapping symptoms to Medical Dictionary..."}
                {loadingStep === 2 && "Generating clinical severity level and priority..."}
                {loadingStep === 3 && "Structuring Observation JSON payload..."}
              </p>
            </div>
          </div>
        )}

        {/* Triage Output result */}
        {triageResult && !loading && (
          <div className="mt-4 border border-[#17B8C9]/35  bg-white p-4 space-y-4 animate-in fade-in duration-300">
            
            {/* Header tags */}
            <div className="flex flex-col sm:flex-row justify-between gap-3 items-start sm:items-center border-b border-gray-100 pb-3">
              <div>
                <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block">DIAGNOSTIC CLASSIFICATION</span>
                <span className="font-bold text-[#0F9CAD] text-base">{triageResult.recommendedCareCategory}</span>
              </div>
              <span className={`inline-flex items-center px-2.5 py-1  border text-[10px] font-mono font-black ${getPriorityColor(triageResult.clinicalPriorityLevel)}`}>
                {getPriorityBadgeText(triageResult.clinicalPriorityLevel)}
              </span>
            </div>

            {/* Assessment Notes */}
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">CLINICAL SUMMARY ADVICE</span>
              <p className="text-xs text-gray-700 leading-relaxed bg-gray-50 p-3.5  border border-gray-150 font-sans shadow-2xs font-medium">
                {triageResult.systemDiagnosisNotes}
              </p>
            </div>

            {/* Home care precautions */}
            <div className="space-y-2">
              <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block">IMMEDIATE HOME CARE PRECAUTIONS</span>
              <ul className="grid grid-cols-1 gap-2">
                {(triageResult.homeCareInstructions || []).map((inst, i) => (
                  <li key={i} className="flex gap-2 items-start text-xs text-gray-650 bg-white p-3  border border-gray-200">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{inst}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Booking Integration button */}
            <div className="bg-[#17B8C9]/5 p-3.5  border border-[#17B8C9]/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-gray-900">Pre-fill Appointment Module</p>
                <p className="text-[11px] text-gray-500 font-medium">Inject these results directly into the clinic reservation scheduler.</p>
              </div>
              <button
                id="apply-triage-to-form"
                onClick={() => onApplyTriageToBooking(triageResult)}
                className="px-4 py-2 bg-[#0F9CAD] hover:bg-[#0A7380] text-white text-xs font-bold  transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
              >
                Book Suggested Service
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* FHIR Interoperability payload inspector */}
            <div className="border border-gray-200  overflow-hidden mt-1 bg-white">
              <button
                id="toggle-fhir-inspector"
                onClick={() => setShowFhirInspector(!showFhirInspector)}
                className="w-full px-3 py-2.5 bg-gray-50 hover:bg-gray-100 text-left flex justify-between items-center text-xs font-bold text-gray-700 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-[#17B8C9]" />
                  Medical Standard Interoperability Payload
                </span>
                <span className="text-[9px] font-mono select-none px-2 py-0.5 bg-[#17B8C9]/10 border border-[#17B8C9]/25 text-[#0F9CAD] rounded">
                  {showFhirInspector ? "HIDE PAYLOAD" : "VIEW INTERNALS"}
                </span>
              </button>
              {showFhirInspector && (
                <div className="p-3 bg-white border-t border-gray-250 text-gray-800 font-mono text-[10px] leading-relaxed overflow-x-auto text-left h-64 border-l-4 border-l-[#17B8C9]">
                  <pre>{JSON.stringify(triageResult, null, 2)}</pre>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
