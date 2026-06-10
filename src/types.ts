/**
 * Full Enterprise Health Information System Type Definitions
 * No acronyms permitted. High clinical standard.
 */

export interface RegisteredMedicalPatient {
  identifier: string;
  isActive: boolean;
  patientName: Array<{
    nameUse: string;
    familyName: string;
    givenNames: string[];
    fullName: string;
  }>;
  telecommunications: Array<{
    communicationSystem: string;
    contactValue: string;
    contactUse: string;
  }>;
  genderIdentity: string;
  dateOfBirth: string;
  residentialAddress: Array<{
    addressLines: string[];
    cityName: string;
    countryName: string;
  }>;
}

export interface ScheduledMedicalAppointment {
  identifier: string;
  bookingStatus: "pending" | "booked" | "arrived" | "fulfilled" | "cancelled";
  serviceCategory: Array<{
    clinicalCoding: Array<{ codingSystem: string; clinicalCode: string; displayTerm: string }>;
    descriptiveText: string;
  }>;
  appointmentDescription: string;
  scheduledStartTime: string;
  durationInMinutes: number;
  patientIdentifier: string;
  patientFullName: string;
  practitionerFullName: string;
  creationTimestamp: string;
  clinicalNotes?: string;
}

export interface MedicalTriageObservation {
  observationIdentifier: string;
  symptomsEvaluated: string;
  recommendedCareCategory: string;
  clinicalTerminologyCode: string;
  clinicalPriorityLevel: "Routine" | "Urgent" | "Emergency";
  homeCareInstructions: string[];
  systemDiagnosisNotes: string;
}

export interface ClinicalMedicalEncounter {
  encounterIdentifier: string;
  patientIdentifier: string;
  practitionerFullName: string;
  encounterTimestamp: string;
  chiefComplaint: string;
  clinicalDiagnosis: string;
  treatmentPlan: string;
}

export interface MedicationPrescription {
  prescriptionIdentifier: string;
  patientIdentifier: string;
  medicationName: string;
  dosageInstructions: string;
  dispenseQuantity: number;
  refillsAllowed: number;
  prescribingPractitioner: string;
  issueTimestamp: string;
}

export interface FinancialTreatmentInvoice {
  invoiceIdentifier: string;
  patientIdentifier: string;
  patientFullName: string;
  totalAmountDue: number;
  currencyCode: string;
  paymentStatus: "Pending" | "Paid" | "Overdue";
  issueTimestamp: string;
  itemizedCharges: Array<{
    serviceDescription: string;
    chargeAmount: number;
  }>;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: "General" | "Cosmetic" | "Emergency" | "Preventive";
  snomedCode: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  duration: string;
  priceEst: string;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  verified?: boolean;
}
