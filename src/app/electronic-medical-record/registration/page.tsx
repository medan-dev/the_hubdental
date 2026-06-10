'use client';
import { useState, useEffect } from 'react';
import { RegisteredMedicalPatient } from '@/src/types';

export default function PatientRegistrationDepartment() {
  const [medicalPatients, setMedicalPatients] = useState<RegisteredMedicalPatient[]>([]);
  const [isRegistering, setIsRegistering] = useState(false);
  const [givenNames, setGivenNames] = useState('');
  const [familyName, setFamilyName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    fetch('/api/agents/registration')
      .then((res) => res.json())
      .then((data) => setMedicalPatients(data.medicalPatients || []))
      .catch(console.error);
  }, []);

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/agents/registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ givenNames, familyName, phoneNumber }),
      });
      const newPatient = await response.json();
      setMedicalPatients((prev) => [...prev, newPatient]);
      setGivenNames('');
      setFamilyName('');
      setPhoneNumber('');
      setIsRegistering(false);
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Patient Registration</h2>
          <p className="text-slate-500 mt-1">Manage demographic records securely.</p>
        </div>
        <button 
          onClick={() => setIsRegistering(!isRegistering)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
        >
          {isRegistering ? 'Cancel Registration' : 'Register New Patient'}
        </button>
      </div>

      {isRegistering && (
        <form onSubmit={handleRegistration} className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Given Names</label>
              <input type="text" required value={givenNames} onChange={(e) => setGivenNames(e.target.value)} className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Family Name</label>
              <input type="text" required value={familyName} onChange={(e) => setFamilyName(e.target.value)} className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Contact Phone</label>
              <input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
          </div>
          <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
            Confirm Registration
          </button>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">Patient Identifier</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Full Name</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Gender</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Contact Value</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {medicalPatients.map((patient) => (
              <tr key={patient.identifier} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500">{patient.identifier}</td>
                <td className="px-6 py-4 font-medium text-slate-900">{patient.patientName?.[0]?.fullName || "Unknown"}</td>
                <td className="px-6 py-4 text-slate-600 capitalize">{patient.genderIdentity}</td>
                <td className="px-6 py-4 text-slate-600">{patient.telecommunications?.[0]?.contactValue}</td>
                <td className="px-6 py-4">
                  <span className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-xs font-semibold">Active</span>
                </td>
              </tr>
            ))}
            {medicalPatients.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No medical patients registered in the database.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
