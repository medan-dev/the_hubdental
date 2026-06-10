import { NextResponse } from 'next/server';
import { medicationPrescriptionsDatabase } from '@/src/lib/db';

export async function GET() {
  return NextResponse.json({
    recordCount: medicationPrescriptionsDatabase.length,
    medicationPrescriptions: medicationPrescriptionsDatabase
  });
}

export async function POST(request: Request) {
  const { patientIdentifier, medicationName, dosageInstructions, dispenseQuantity } = await request.json();

  if (!medicationName || !dosageInstructions) {
    return NextResponse.json({ errorMessage: "Medication name and dosage instructions are required." }, { status: 400 });
  }

  const newPrescription = {
    prescriptionIdentifier: "prescription-" + Math.floor(1000 + Math.random() * 9000),
    patientIdentifier: patientIdentifier || "Anonymous",
    medicationName: medicationName,
    dosageInstructions: dosageInstructions,
    dispenseQuantity: dispenseQuantity || 1,
    refillsAllowed: 0,
    prescribingPractitioner: "Senior Medical Officer",
    issueTimestamp: new Date().toISOString()
  };

  medicationPrescriptionsDatabase.push(newPrescription);
  return NextResponse.json(newPrescription, { status: 201 });
}
