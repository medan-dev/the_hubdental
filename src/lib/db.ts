import { GoogleGenAI } from "@google/genai";
import {
  RegisteredMedicalPatient,
  ScheduledMedicalAppointment,
  MedicalTriageObservation,
  ClinicalMedicalEncounter,
  MedicationPrescription,
  FinancialTreatmentInvoice
} from "../types";

let artificialIntelligenceClient: GoogleGenAI | null = null;
export function getGeminiClient(): GoogleGenAI | null {
  if (!artificialIntelligenceClient) {
    const accessKey = process.env.GEMINI_API_KEY;
    if (accessKey) {
      artificialIntelligenceClient = new GoogleGenAI({
        apiKey: accessKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return artificialIntelligenceClient;
}

export const medicalPatientsDatabase: RegisteredMedicalPatient[] = [
  {
    identifier: "patient-001",
    isActive: true,
    patientName: [{ nameUse: "official", familyName: "Musoke", givenNames: ["Derrick"], fullName: "Derrick Musoke" }],
    telecommunications: [
      { communicationSystem: "phone", contactValue: "+256 701 554321", contactUse: "mobile" },
      { communicationSystem: "email", contactValue: "derrick.m@gmail.com", contactUse: "home" }
    ],
    genderIdentity: "male",
    dateOfBirth: "1994-08-12",
    residentialAddress: [{ addressLines: ["Kisementi, Kololo"], cityName: "Kampala", countryName: "Uganda" }]
  },
  {
    identifier: "patient-002",
    isActive: true,
    patientName: [{ nameUse: "official", familyName: "Namatovu", givenNames: ["Priscila"], fullName: "Priscila Namatovu" }],
    telecommunications: [
      { communicationSystem: "phone", contactValue: "+256 772 101202", contactUse: "mobile" },
      { communicationSystem: "email", contactValue: "namatovu.p@yahoo.com", contactUse: "home" }
    ],
    genderIdentity: "female",
    dateOfBirth: "1989-11-23",
    residentialAddress: [{ addressLines: ["Mengo Hill Road"], cityName: "Kampala", countryName: "Uganda" }]
  }
];

export const medicalAppointmentsDatabase: ScheduledMedicalAppointment[] = [
  {
    identifier: "appointment-101",
    bookingStatus: "booked",
    serviceCategory: [
      {
        clinicalCoding: [{ codingSystem: "http://snomed.info/sct", clinicalCode: "359671007", displayTerm: "Preventive dental service" }],
        descriptiveText: "Routine Dental Cleaning and Scaling"
      }
    ],
    appointmentDescription: "Bi-annual periodontal maintenance and prophylaxis",
    scheduledStartTime: "2026-06-12T10:30:00",
    durationInMinutes: 45,
    patientIdentifier: "patient-001",
    patientFullName: "Derrick Musoke",
    practitionerFullName: "Dr. Raymond Kakonge, Dental Surgeon",
    creationTimestamp: "2026-06-08T14:20:00",
    clinicalNotes: "Patient reports mild scaling on molar 37."
  }
];

export const clinicalEncountersDatabase: ClinicalMedicalEncounter[] = [];
export const medicationPrescriptionsDatabase: MedicationPrescription[] = [];
export const financialInvoicesDatabase: FinancialTreatmentInvoice[] = [];

export function handleRuleBasedTriage(patientSymptoms: string): MedicalTriageObservation {
  const lowerSymptoms = patientSymptoms.toLowerCase();
  let recommendedCategory = "General Consultation";
  let clinicalTerminology = "401910008"; 
  let clinicalPriority: "Routine" | "Urgent" | "Emergency" = "Routine";
  let keyCareAdvice = [
    "Schedule a clinical diagnostic appointment.",
    "Avoid extreme temperatures in foods and beverages.",
    "Maintain gentle oral hygiene."
  ];

  if (lowerSymptoms.includes("pain") || lowerSymptoms.includes("throbbing")) {
    clinicalPriority = "Urgent";
    recommendedCategory = "Emergency Dental Care and Pain Relief";
    clinicalTerminology = "387652009";
    keyCareAdvice = [
      "Take mild pain relievers as recommended by a pharmacist.",
      "Rinse gently with warm salt water.",
      "Seek emergency consultation if the pain prevents sleep."
    ];
  }

  return {
    observationIdentifier: "triage-fallback-" + Math.floor(Math.random() * 100000),
    symptomsEvaluated: patientSymptoms,
    recommendedCareCategory: recommendedCategory,
    clinicalTerminologyCode: clinicalTerminology,
    clinicalPriorityLevel: clinicalPriority,
    homeCareInstructions: keyCareAdvice,
    systemDiagnosisNotes: "Computed using Hub Rule-Based Engine. Activate artificial intelligence for full evaluation."
  };
}
