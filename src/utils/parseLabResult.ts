import { v4 as uuidv4 } from "uuid";
import type { LabResult } from "@/types/LabResult";

export function parseLabResult(rawdata: string): LabResult[] {
  const lines = rawdata.trim().split(/\r?\n/);
  const headerIndex = lines.findIndex((line) => line.startsWith("CLINIC_NO"));
  const headers = lines[headerIndex].split("|").map((h) => h.trim());
  const dataLines = lines
    .slice(headerIndex + 1)
    .filter((line) => line.includes("|"));

  return dataLines.map((line) => {
    const values = line.split("|").map((v) => v.trim());

    while (values.length < headers.length) {
      values.push("");
    }

    const result = Object.fromEntries(
      headers.map((key, i) => [key, values[i] ?? ""])
    );

    return {
      id: uuidv4(),
      ...result,
    } as LabResult;
  });
}
