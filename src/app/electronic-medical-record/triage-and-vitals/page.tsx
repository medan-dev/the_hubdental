'use client';
import { useState } from 'react';
import { MedicalTriageObservation } from '@/src/types';
import { Activity } from 'lucide-react';

export default function TriageAndVitalsDepartment() {
  const [symptoms, setSymptoms] = useState('');
  const [triageResult, setTriageResult] = useState<MedicalTriageObservation | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTriageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const response = await fetch('/api/agents/triage-and-vitals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patientSymptoms: symptoms }),
      });
      const data = await response.json();
      setTriageResult(data);
    } catch (error) {
      console.error("Triage failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Triage and Vitals</h2>
        <p className="text-slate-500 mt-1">Intelligent assessment and emergency prioritization.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm">
          <div className="flex items-center mb-4 text-red-600">
            <Activity className="w-5 h-5 mr-2" />
            <h3 className="font-bold">Record Clinical Symptoms</h3>
          </div>
          <form onSubmit={handleTriageSubmit}>
            <textarea 
              required
              rows={5}
              placeholder="Describe patient pain levels, bleeding, swelling, or recent trauma..."
              className="w-full border border-slate-300 rounded-lg p-4 focus:ring-2 focus:ring-red-500 focus:outline-none mb-4 text-sm"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
            >
              {isProcessing ? 'Agent is analyzing...' : 'Run Triage Assessment'}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="bg-slate-900 text-slate-200 p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-white mb-4 border-b border-slate-700 pb-2">Medical Evaluation Output</h3>
          {triageResult ? (
            <div className="space-y-4 text-sm">
              <div>
                <span className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Priority Level</span>
                <span className={`inline-block px-3 py-1 rounded font-bold text-xs ${
                  triageResult.clinicalPriorityLevel === 'Emergency' ? 'bg-red-500 text-white' :
                  triageResult.clinicalPriorityLevel === 'Urgent' ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'
                }`}>
                  {triageResult.clinicalPriorityLevel}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Clinical Terminology</span>
                <span className="font-mono text-blue-300">{triageResult.clinicalTerminologyCode} - {triageResult.recommendedCareCategory}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs uppercase tracking-wider mb-1">System Diagnosis Notes</span>
                <p className="leading-relaxed">{triageResult.systemDiagnosisNotes}</p>
              </div>
              <div>
                <span className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Care Instructions</span>
                <ul className="list-disc pl-4 space-y-1">
                  {triageResult.homeCareInstructions?.map((instruction, idx) => (
                    <li key={idx}>{instruction}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-slate-500 text-sm">
              Submit symptoms to generate evaluation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
