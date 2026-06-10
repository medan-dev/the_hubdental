import { NextResponse } from 'next/server';
import { financialInvoicesDatabase } from '@/src/lib/db';

export async function GET() {
  return NextResponse.json({
    recordCount: financialInvoicesDatabase.length,
    financialInvoices: financialInvoicesDatabase
  });
}

export async function POST(request: Request) {
  const { patientIdentifier, patientFullName, itemizedCharges } = await request.json();

  if (!itemizedCharges || itemizedCharges.length === 0) {
    return NextResponse.json({ errorMessage: "Itemized charges are required to generate an invoice." }, { status: 400 });
  }

  const totalAmountDue = itemizedCharges.reduce((sum: number, item: any) => sum + (item.chargeAmount || 0), 0);

  const newInvoice = {
    invoiceIdentifier: "invoice-" + Math.floor(1000 + Math.random() * 9000),
    patientIdentifier: patientIdentifier || "Anonymous",
    patientFullName: patientFullName || "Anonymous",
    totalAmountDue: totalAmountDue,
    currencyCode: "UGX",
    paymentStatus: "Pending" as const,
    issueTimestamp: new Date().toISOString(),
    itemizedCharges: itemizedCharges
  };

  financialInvoicesDatabase.push(newInvoice);
  return NextResponse.json(newInvoice, { status: 201 });
}
