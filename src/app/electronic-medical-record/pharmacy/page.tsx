'use client';
import { useState, useEffect } from 'react';
import { MedicationPrescription } from '@/src/types';

export default function PharmacyDispensaryDepartment() {
  const [prescriptions, setPrescriptions] = useState<MedicationPrescription[]>([]);
  const [medicationName, setMedicationName] = useState('');
  const [dosageInstructions, setDosageInstructions] = useState('');

  useEffect(() => {
    fetch('/api/agents/pharmacy')
      .then((res) => res.json())
      .then((data) => setPrescriptions(data.medicationPrescriptions || []))
      .catch(console.error);
  }, []);

  const handlePrescribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/agents/pharmacy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ medicationName, dosageInstructions }),
      });
      const data = await response.json();
      setPrescriptions((prev) => [...prev, data]);
      setMedicationName('');
      setDosageInstructions('');
    } catch (error) {
      console.error("Prescription failed:", error);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Pharmacy Dispensary</h2>
          <p className="text-slate-500 mt-1">Manage medical prescriptions and dosages.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm mb-8">
        <h3 className="font-bold text-emerald-800 mb-4">Create New Prescription</h3>
        <form onSubmit={handlePrescribe} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input type="text" required placeholder="Medication Name" value={medicationName} onChange={(e) => setMedicationName(e.target.value)} className="border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
          <input type="text" required placeholder="Dosage Instructions (e.g. 500mg BD x 5 Days)" value={dosageInstructions} onChange={(e) => setDosageInstructions(e.target.value)} className="border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg py-2 transition-colors">Authorize Prescription</button>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">Prescription Identifier</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Medication</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Dosage Instructions</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Date Issued</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {prescriptions.map((script) => (
              <tr key={script.prescriptionIdentifier} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500">{script.prescriptionIdentifier}</td>
                <td className="px-6 py-4 font-bold text-slate-900">{script.medicationName}</td>
                <td className="px-6 py-4 text-slate-600">{script.dosageInstructions}</td>
                <td className="px-6 py-4 text-slate-500">{new Date(script.issueTimestamp).toLocaleDateString()}</td>
              </tr>
            ))}
            {prescriptions.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500">No prescriptions logged in the system.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
