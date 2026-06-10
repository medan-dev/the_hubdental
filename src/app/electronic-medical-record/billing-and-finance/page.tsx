'use client';
import { useState, useEffect } from 'react';
import { FinancialTreatmentInvoice } from '@/src/types';

export default function BillingAndFinanceDepartment() {
  const [invoices, setInvoices] = useState<FinancialTreatmentInvoice[]>([]);
  const [patientFullName, setPatientFullName] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');
  const [chargeAmount, setChargeAmount] = useState('');

  useEffect(() => {
    fetch('/api/agents/billing-and-finance')
      .then((res) => res.json())
      .then((data) => setInvoices(data.financialInvoices || []))
      .catch(console.error);
  }, []);

  const handleInvoiceCreation = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/agents/billing-and-finance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientFullName,
          itemizedCharges: [{ serviceDescription, chargeAmount: Number(chargeAmount) }]
        }),
      });
      const data = await response.json();
      setInvoices((prev) => [...prev, data]);
      setPatientFullName('');
      setServiceDescription('');
      setChargeAmount('');
    } catch (error) {
      console.error("Invoice creation failed:", error);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Billing and Finance</h2>
        <p className="text-slate-500 mt-1">Generate treatment invoices and track hospital revenue.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-sm mb-8">
        <h3 className="font-bold text-amber-800 mb-4">Generate Financial Invoice</h3>
        <form onSubmit={handleInvoiceCreation} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input type="text" required placeholder="Patient Full Name" value={patientFullName} onChange={(e) => setPatientFullName(e.target.value)} className="border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none" />
          <input type="text" required placeholder="Service Rendered" value={serviceDescription} onChange={(e) => setServiceDescription(e.target.value)} className="border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none" />
          <input type="number" required placeholder="Charge Amount (UGX)" value={chargeAmount} onChange={(e) => setChargeAmount(e.target.value)} className="border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none" />
          <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg py-2 transition-colors">Issue Invoice</button>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-amber-100 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">Invoice Identifier</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Patient</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Total Due</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((inv) => (
              <tr key={inv.invoiceIdentifier} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500">{inv.invoiceIdentifier}</td>
                <td className="px-6 py-4 font-medium text-slate-900">{inv.patientFullName}</td>
                <td className="px-6 py-4 font-bold text-slate-900">{inv.currencyCode} {inv.totalAmountDue.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    inv.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {inv.paymentStatus}
                  </span>
                </td>
              </tr>
            ))}
            {invoices.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500">No invoices have been issued yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
