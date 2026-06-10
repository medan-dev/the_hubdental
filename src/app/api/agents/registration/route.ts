import { NextResponse } from 'next/server';
import { medicalPatientsDatabase } from '@/src/lib/db';

export async function GET() {
  return NextResponse.json({
    recordCount: medicalPatientsDatabase.length,
    medicalPatients: medicalPatientsDatabase
  });
}

export async function POST(request: Request) {
  const data = await request.json();
  const { givenNames, familyName, phoneNumber, emailAddress, genderIdentity, dateOfBirth } = data;

  if (!givenNames || !familyName) {
    return NextResponse.json({ errorMessage: "Given names and Family name are mandatory for medical registration." }, { status: 400 });
  }

  const newPatient = {
    identifier: "patient-" + Math.floor(1000 + Math.random() * 9000),
    isActive: true,
    patientName: [
      {
        nameUse: "official",
        familyName: familyName,
        givenNames: Array.isArray(givenNames) ? givenNames : [givenNames],
        fullName: `${givenNames} ${familyName}`
      }
    ],
    telecommunications: [
      { communicationSystem: "phone", contactValue: phoneNumber || "", contactUse: "mobile" },
      { communicationSystem: "email", contactValue: emailAddress || "", contactUse: "home" }
    ],
    genderIdentity: genderIdentity || "unknown",
    dateOfBirth: dateOfBirth || "1990-01-01",
    residentialAddress: [{ addressLines: ["Kampala"], cityName: "Kampala", countryName: "Uganda" }]
  };

  medicalPatientsDatabase.push(newPatient);
  return NextResponse.json(newPatient, { status: 201 });
}
