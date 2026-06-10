import { NextResponse } from 'next/server';
import { getGeminiClient, handleRuleBasedTriage } from '@/src/lib/db';

export async function POST(request: Request) {
  const { patientSymptoms } = await request.json();

  if (!patientSymptoms || patientSymptoms.trim() === "") {
    return NextResponse.json({ errorMessage: "Please describe your symptoms for medical triage." }, { status: 400 });
  }

  const artificialIntelligenceClient = getGeminiClient();
  if (!artificialIntelligenceClient) {
    const fallbackObservation = handleRuleBasedTriage(patientSymptoms);
    return NextResponse.json(fallbackObservation);
  }

  try {
    const diagnosticPrompt = `Analyze these medical symptoms described by a patient in Kampala, Uganda:
"${patientSymptoms}"

Provide a professional, medical-triage output structured in JSON. Do not use any acronyms (e.g. no EMR, no FHIR, no Rx).
Return ONLY a JSON object exactly matching this structure:
{
  "observationIdentifier": "unique-id",
  "symptomsEvaluated": "string",
  "recommendedCareCategory": "string",
  "clinicalTerminologyCode": "string (SNOMED-CT code)",
  "clinicalPriorityLevel": "Routine | Urgent | Emergency",
  "homeCareInstructions": ["array of instructions"],
  "systemDiagnosisNotes": "string summary"
}`;

    const response = await artificialIntelligenceClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: diagnosticPrompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const textResponse = response.text || "";
    const cleanedJson = textResponse.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanedJson);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Gemini triage agent error:", error);
    const fallbackObservation = handleRuleBasedTriage(patientSymptoms);
    fallbackObservation.systemDiagnosisNotes += " (Note: Safely fell back to rule-based engine due to exception)";
    return NextResponse.json(fallbackObservation);
  }
}
