import { useCallback, useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type HeaderContext,
  type CellContext,
} from "@tanstack/react-table";
import LabResultHeader from "./LabResultHeader";
import { visibleKeys, type LabResult } from "@/types/LabResult";
import EditCell from "./EditCell";
import { labResultColumns } from "@/config/labResultColumns";

interface Props {
  data: LabResult[];
  onUpdate: (updated: LabResult[]) => void;
}

export default function LabResultTable({ data, onUpdate }: Props) {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [editedData, setEditedData] = useState<LabResult[]>(data);
  const [editingRowId, setEditingRowId] = useState<string | null>(null);

  useEffect(() => {
    if (data !== editedData) {
      setEditedData(data);
    }
  }, [data]);

  const handleSave = useCallback(
    (rowId: string, key: keyof LabResult, newValue: string) => {
      setEditedData((prev) =>
        prev.map((row) =>
          row.id === rowId ? { ...row, [key]: newValue } : row
        )
      );
      setEditingRowId(null);
      onUpdate(
        editedData.map((row) =>
          row.id === rowId ? { ...row, [key]: newValue } : row
        )
      );
    },
    [editedData, onUpdate]
  );

  const columns = useMemo<ColumnDef<LabResult, string>[]>(
    () => [
      ...visibleKeys.map((key) => ({
        accessorKey: key,
        header: (info: HeaderContext<LabResult, string>) => (
          <LabResultHeader info={info} name={labResultColumns[key] ?? key} />
        ),
        cell: ({ row }: CellContext<LabResult, string>) => {
          const rowId = row.original.id;
          const value = row.original[key] ?? "";

          if (key === "NOTE") {
            const isEditing = editingRowId === rowId;
            return isEditing ? (
              <EditCell
                initialvalue={value}
                onSave={(newValue) =>
                  handleSave(rowId, key as keyof LabResult, newValue)
                }
                onCancel={() => setEditingRowId(null)}
              />
            ) : (
              <span>{value || "-"}</span>
            );
          }

          if (key === "NONSPECREFS") {
            const raw = value.trim();
            if (!raw) return <span>-</span>;

            const rules = raw
              .split(/,(?=\s*[<>]=?)/)
              .map((rule) => rule.trim());

            return (
              <div className="flex flex-col text-sm text-muted-foreground text-left whitespace-pre-wrap">
                {rules.map((line, i) => (
                  <span key={i}>{line || "-"}</span>
                ))}
              </div>
            );
          }

          return <span>{value || "-"}</span>;
        },
      })),

      {
        id: "actions",
        header: () => <span>Actions</span>,
        cell: ({ row }) => {
          const rowId = row.original.id;
          const isEditing = editingRowId === rowId;

          return (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEditingRowId(isEditing ? null : rowId)}
              disabled={editingRowId !== null && !isEditing}
            >
              {isEditing ? "Cancel" : "Edit"}
            </Button>
          );
        },
      },
    ],
    [editingRowId, handleSave]
  );

  const table = useReactTable({
    data: editedData,
    columns,
    state: { globalFilter, sorting, pagination },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="space-y-4">
      <Input
        placeholder="Search all columns..."
        value={globalFilter}
        onChange={(e) => setGlobalFilter(e.target.value)}
        className="w-full max-w-sm"
      />
      <div className="w-full overflow-x-auto border rounded-md">
        <Table>
          <TableHeader className="sticky top-0 z-20 bg-background shadow-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    onClick={
                      header.column.getCanSort()
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                    className="px-4 py-2 text-left text-sm font-semibold text-muted-foreground"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="px-4 py-2 text-left text-sm align-top whitespace-nowrap"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between pt-6 gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <span>
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
