import { NextResponse } from 'next/server';
import { getGeminiClient, clinicalEncountersDatabase } from '@/src/lib/db';

export async function POST(request: Request) {
  const { patientIdentifier, practitionerFullName, chiefComplaint } = await request.json();

  if (!chiefComplaint) {
    return NextResponse.json({ errorMessage: "Chief complaint is mandatory." }, { status: 400 });
  }

  const artificialIntelligenceClient = getGeminiClient();
  if (!artificialIntelligenceClient) {
    return NextResponse.json({ errorMessage: "Artificial Intelligence module is offline." }, { status: 503 });
  }

  try {
    const diagnosticPrompt = `You are a Senior Specialist Medical Agent in Kampala. 
    Analyze this chief complaint: "${chiefComplaint}".
    Provide a clinical diagnosis and a treatment plan. Do not use acronyms.
    Return JSON only:
    {
      "clinicalDiagnosis": "string",
      "treatmentPlan": "string"
    }`;

    const response = await artificialIntelligenceClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: diagnosticPrompt,
      config: { responseMimeType: "application/json" }
    });

    const cleanedJson = (response.text || "").replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanedJson);

    const newEncounter = {
      encounterIdentifier: "encounter-" + Math.floor(Math.random() * 100000),
      patientIdentifier: patientIdentifier || "Anonymous",
      practitionerFullName: practitionerFullName || "Senior Medical Officer",
      encounterTimestamp: new Date().toISOString(),
      chiefComplaint: chiefComplaint,
      clinicalDiagnosis: result.clinicalDiagnosis,
      treatmentPlan: result.treatmentPlan
    };

    clinicalEncountersDatabase.push(newEncounter);
    return NextResponse.json(newEncounter);
  } catch (error: any) {
    return NextResponse.json({ errorMessage: "Clinical evaluation failed." }, { status: 500 });
  }
}
