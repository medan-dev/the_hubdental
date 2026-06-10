'use client';
import { useState, useEffect } from 'react';
import { ScheduledMedicalAppointment } from '@/src/types';

export default function SchedulingDepartment() {
  const [appointments, setAppointments] = useState<ScheduledMedicalAppointment[]>([]);

  useEffect(() => {
    fetch('/api/agents/appointments')
      .then((res) => res.json())
      .then((data) => setAppointments(data.medicalAppointments || []))
      .catch(console.error);
  }, []);

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Facility Scheduling</h2>
        <p className="text-slate-500 mt-1">Manage clinical appointments and operatories.</p>
      </div>

      <div className="bg-white rounded-2xl border border-purple-100 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">Time</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Patient</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Service Category</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Practitioner</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {appointments.map((apt) => (
              <tr key={apt.identifier} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">{new Date(apt.scheduledStartTime).toLocaleString()}</td>
                <td className="px-6 py-4 font-medium text-slate-700">{apt.patientFullName}</td>
                <td className="px-6 py-4 text-slate-600">{apt.serviceCategory?.[0]?.descriptiveText}</td>
                <td className="px-6 py-4 text-slate-600">{apt.practitionerFullName}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                    apt.bookingStatus === 'booked' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-800'
                  }`}>
                    {apt.bookingStatus}
                  </span>
                </td>
              </tr>
            ))}
            {appointments.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No scheduled medical appointments found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
