import { NextResponse } from 'next/server';
import { medicalAppointmentsDatabase } from '@/src/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const patientIdentifier = searchParams.get('patient');
  
  let filteredList = medicalAppointmentsDatabase;
  if (patientIdentifier) {
    filteredList = medicalAppointmentsDatabase.filter((a) => a.patientIdentifier === patientIdentifier);
  }
  return NextResponse.json({
    recordCount: filteredList.length,
    medicalAppointments: filteredList
  });
}

export async function POST(request: Request) {
  const { patientIdentifier, patientFullName, serviceType, scheduledStartTime, clinicalNotes } = await request.json();

  if (!patientFullName || !scheduledStartTime) {
    return NextResponse.json({ errorMessage: "Patient name and scheduled start time are required." }, { status: 400 });
  }

  const newAppointment = {
    identifier: "appointment-" + Math.floor(1000 + Math.random() * 9000),
    bookingStatus: "pending",
    serviceCategory: [
      {
        clinicalCoding: [{ codingSystem: "http://snomed.info/sct", clinicalCode: "359671007", displayTerm: "Preventive dental service" }],
        descriptiveText: serviceType || "General Routine Care"
      }
    ],
    appointmentDescription: `Scheduled Medical Care: ${serviceType || "General Consultation"}`,
    scheduledStartTime: scheduledStartTime,
    durationInMinutes: 40,
    patientIdentifier: patientIdentifier || "Anonymous",
    patientFullName: patientFullName,
    practitionerFullName: "Senior Medical Officer",
    creationTimestamp: new Date().toISOString(),
    clinicalNotes: clinicalNotes || ""
  };

  medicalAppointmentsDatabase.unshift(newAppointment as any);
  return NextResponse.json(newAppointment, { status: 201 });
}
