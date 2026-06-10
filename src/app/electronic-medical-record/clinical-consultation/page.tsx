'use client';
import { useState } from 'react';
import { ClinicalMedicalEncounter } from '@/src/types';
import { Stethoscope } from 'lucide-react';

export default function ClinicalConsultationDepartment() {
  const [complaint, setComplaint] = useState('');
  const [encounter, setEncounter] = useState<ClinicalMedicalEncounter | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const response = await fetch('/api/agents/clinical-consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chiefComplaint: complaint }),
      });
      const data = await response.json();
      setEncounter(data);
    } catch (error) {
      console.error("Clinical consult failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Clinical Consultation</h2>
        <p className="text-slate-500 mt-1">Specialist diagnostic and treatment planning.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-teal-100 shadow-sm mb-8">
        <div className="flex items-center mb-4 text-teal-600">
          <Stethoscope className="w-5 h-5 mr-2" />
          <h3 className="font-bold">Log Clinical Encounter</h3>
        </div>
        <form onSubmit={handleConsultSubmit}>
          <textarea 
            required
            rows={4}
            placeholder="Describe the chief complaint and clinical findings..."
            className="w-full border border-slate-300 rounded-lg p-4 focus:ring-2 focus:ring-teal-500 focus:outline-none mb-4 text-sm"
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
          />
          <button 
            type="submit" 
            disabled={isProcessing}
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors disabled:opacity-50"
          >
            {isProcessing ? 'Generating Treatment Plan...' : 'Generate Clinical Plan'}
          </button>
        </form>
      </div>

      {encounter && (
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">Medical Encounter Record</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="text-slate-500 block text-xs uppercase tracking-wider mb-1">Clinical Diagnosis</span>
              <p className="text-sm font-medium text-slate-900 bg-white p-4 rounded-lg border border-slate-100">{encounter.clinicalDiagnosis}</p>
            </div>
            <div>
              <span className="text-slate-500 block text-xs uppercase tracking-wider mb-1">Proposed Treatment Plan</span>
              <p className="text-sm font-medium text-slate-900 bg-white p-4 rounded-lg border border-slate-100">{encounter.treatmentPlan}</p>
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400 font-mono">
            Encounter Identifier: {encounter.encounterIdentifier} | Practitioner: {encounter.practitionerFullName}
          </div>
        </div>
      )}
    </div>
  );
}
