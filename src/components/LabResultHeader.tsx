import type { LabResult } from "@/types/LabResult";
import type { HeaderContext } from "@tanstack/react-table";
import { FaSortAlphaDown, FaSortAlphaUp } from "react-icons/fa";

interface DefaultHeaderProp {
  info: HeaderContext<LabResult, unknown>;
  name: string;
}

export default function LabResultHeader({ info, name }: DefaultHeaderProp) {
  const sorted = info.column.getIsSorted();
  return (
    <div
      onClick={() => info.column.toggleSorting(sorted === "asc")}
      className="flex items-center gap-2 cursor-pointer select-none"
    >
      <span>{name}</span>
      {sorted === "asc" && <FaSortAlphaUp />}
      {sorted === "desc" && <FaSortAlphaDown />}
    </div>
  );
}
