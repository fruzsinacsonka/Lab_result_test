import type { LabResult } from "@/types/LabResult";
export const labResultColumns: Partial<Record<keyof LabResult, string>> = {
  CLINIC_NO: "Clinic No",
  BARCODE: "Barcode",
  PATIENT_ID: "Patient ID",
  PATIENT_NAME: "Patient Name",
  DOB: "Date of Birth",
  GENDER: "Gender",
  COLLECTIONDATE: "Collection Date",
  COLLECTIONTIME: "Collection Time",
  TESTCODE: "Test Code",
  TESTNAME: "Test Name",
  RESULT: "Result",
  UNIT: "Unit",
  REFRANGELOW: "Reference Range Low",
  REFRANGEHIGH: "Reference Range High",
  NOTE: "Note",
  NONSPECREFS: "Non Specific Reference",
};
