import Link from 'next/link';
import { Activity, Users, Calendar, Pill, DollarSign, Stethoscope, Home } from 'lucide-react';

export default function ElectronicMedicalRecordLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex shrink-0">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold tracking-tight">The Hub E.M.R.</h2>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Medical Staff Portal</p>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 space-y-1">
          <Link href="/electronic-medical-record" className="flex items-center px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors">
            <Home className="w-4 h-4 mr-3 text-slate-400" />
            Dashboard Home
          </Link>
          <Link href="/electronic-medical-record/registration" className="flex items-center px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors">
            <Users className="w-4 h-4 mr-3 text-blue-400" />
            Patient Registration
          </Link>
          <Link href="/electronic-medical-record/triage-and-vitals" className="flex items-center px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors">
            <Activity className="w-4 h-4 mr-3 text-red-400" />
            Triage and Vitals
          </Link>
          <Link href="/electronic-medical-record/clinical-consultation" className="flex items-center px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors">
            <Stethoscope className="w-4 h-4 mr-3 text-teal-400" />
            Clinical Consultation
          </Link>
          <Link href="/electronic-medical-record/appointments" className="flex items-center px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors">
            <Calendar className="w-4 h-4 mr-3 text-purple-400" />
            Scheduling
          </Link>
          <Link href="/electronic-medical-record/pharmacy" className="flex items-center px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors">
            <Pill className="w-4 h-4 mr-3 text-emerald-400" />
            Pharmacy Dispensary
          </Link>
          <Link href="/electronic-medical-record/billing-and-finance" className="flex items-center px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors">
            <DollarSign className="w-4 h-4 mr-3 text-amber-400" />
            Billing and Finance
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <Link href="/" className="text-xs text-slate-400 hover:text-white transition-colors flex items-center justify-center">
            Return to Public Site
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-8 justify-between shrink-0 shadow-sm">
          <h1 className="text-lg font-semibold text-slate-800">Electronic Medical Record System</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">Secure Enterprise Session</span>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          {children}
        </div>
      </main>
    </div>
  );
}
