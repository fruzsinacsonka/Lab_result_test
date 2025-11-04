export interface LabResult {
  id: string;
  CLINIC_NO: string;
  BARCODE: string;
  PATIENT_ID: string;
  PATIENT_NAME: string;
  DOB: string;
  GENDER: string;
  COLLECTIONDATE: string;
  COLLECTIONTIME: string;
  TESTCODE: string;
  TESTNAME: string;
  RESULT: string;
  UNIT: string;
  REFRANGELOW: string;
  REFRANGEHIGH: string;
  NOTE: string;
  NONSPECREFS: string;
}

export const visibleKeys: (keyof LabResult)[] = [
  "CLINIC_NO",
  "BARCODE",
  "PATIENT_ID",
  "PATIENT_NAME",
  "DOB",
  "GENDER",
  "COLLECTIONDATE",
  "COLLECTIONTIME",
  "TESTCODE",
  "TESTNAME",
  "RESULT",
  "UNIT",
  "REFRANGELOW",
  "REFRANGEHIGH",
  "NOTE",
  "NONSPECREFS",
];
