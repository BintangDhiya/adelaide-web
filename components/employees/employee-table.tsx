"use client";

import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { EmployeeDirectoryItem } from "@/types/employee";

interface EmployeeTableProps {
    items: EmployeeDirectoryItem[];
}

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "PG";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function EmployeeTable({ items }: EmployeeTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[210px]">
                        Nama
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        NP
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[200px]">
                        Jabatan
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[180px]">
                        Unit Kerja
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[150px]">
                        Pangkat &amp; Grade
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                        Kategori
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {items.length === 0 ? (
                    <TableRow>
                        <TableCell
                            colSpan={6}
                            className="px-3 py-10 text-center text-xs text-slate-500"
                        >
                            Tidak ada data pegawai yang sesuai dengan filter.
                        </TableCell>
                    </TableRow>
                ) : (
                    items.map((emp) => (
                        <TableRow
                            key={emp.id}
                            className="border-b border-slate-100 hover:bg-slate-50/70 align-middle"
                        >
                            <TableCell className="px-3 py-2.5 whitespace-normal">
                                <div className="flex items-center gap-2.5">
                                    <div className="size-7 rounded-md bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold flex items-center justify-center shrink-0 tabular-nums">
                                        {getInitials(emp.name)}
                                    </div>
                                    <span className="text-sm font-medium text-slate-900 uppercase leading-snug">
                    {emp.name}
                  </span>
                                </div>
                            </TableCell>
                            <TableCell className="px-3 py-2.5 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                                {emp.np}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-sm text-slate-700 whitespace-normal leading-snug">
                                {emp.position}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-sm text-slate-700 whitespace-normal leading-snug">
                                {emp.unit}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 tabular-nums whitespace-normal leading-snug">
                                {emp.rankGrade}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-right whitespace-nowrap">
                                <Badge
                                    variant="outline"
                                    className="rounded-md bg-slate-50 text-slate-700 border-slate-200 font-normal"
                                >
                                    {emp.category}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    );
}