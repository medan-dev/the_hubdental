'use client';
import { Activity, Users, Calendar, Pill, DollarSign, Stethoscope } from 'lucide-react';
import Link from 'next/link';

export default function ElectronicMedicalRecordDashboard() {
  const departments = [
    { name: 'Patient Registration', icon: Users, path: '/electronic-medical-record/registration', color: 'bg-blue-50 text-blue-600 border-blue-200', desc: 'Manage patient demographics and standard identifiers.' },
    { name: 'Triage and Vitals', icon: Activity, path: '/electronic-medical-record/triage-and-vitals', color: 'bg-red-50 text-red-600 border-red-200', desc: 'Assess symptoms, record vitals, prioritize emergencies.' },
    { name: 'Clinical Consultation', icon: Stethoscope, path: '/electronic-medical-record/clinical-consultation', color: 'bg-teal-50 text-teal-600 border-teal-200', desc: 'Diagnosis, treatment planning, and medical encounters.' },
    { name: 'Scheduling', icon: Calendar, path: '/electronic-medical-record/appointments', color: 'bg-purple-50 text-purple-600 border-purple-200', desc: 'Manage facility capacity, doctors, and patient flow.' },
    { name: 'Pharmacy Dispensary', icon: Pill, path: '/electronic-medical-record/pharmacy', color: 'bg-emerald-50 text-emerald-600 border-emerald-200', desc: 'Review prescriptions, dosage, and dispense medications.' },
    { name: 'Billing and Finance', icon: DollarSign, path: '/electronic-medical-record/billing-and-finance', color: 'bg-amber-50 text-amber-600 border-amber-200', desc: 'Generate itemized invoices and track financial health.' },
  ];

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">System Overview</h2>
        <p className="text-slate-500 mt-2 text-lg">Select a specialized medical department to begin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => {
          const Icon = dept.icon;
          return (
            <Link key={dept.name} href={dept.path} className="group block">
              <div className={`h-full p-6 rounded-2xl border ${dept.color} bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${dept.color.split(' ')[0]} ${dept.color.split(' ')[1]} border ${dept.color.split(' ')[2]}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{dept.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{dept.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
