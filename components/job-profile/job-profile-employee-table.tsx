"use client";

import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { AdminJobProfileRecord } from "@/types/admin-job-profile";

interface JobProfileEmployeeTableProps {
    items: AdminJobProfileRecord[];
    selectedId: string | null;
    onSelectEmployee: (item: AdminJobProfileRecord) => void;
    onDelete: (item: AdminJobProfileRecord) => void;
}

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "PG";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function JobProfileEmployeeTable({
                                            items,
                                            selectedId,
                                            onSelectEmployee,
                                            onDelete,
                                        }: JobProfileEmployeeTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[200px]">
                        Nama Pegawai
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        NP
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[220px]">
                        Jabatan
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Grade
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Status Job Profile
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        E-Learning Path
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                        Aksi
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {items.length === 0 ? (
                    <TableRow>
                        <TableCell
                            colSpan={7}
                            className="px-3 py-10 text-center text-xs text-slate-500"
                        >
                            Tidak ada data pegawai yang sesuai dengan pencarian atau filter.
                        </TableCell>
                    </TableRow>
                ) : (
                    items.map((item) => {
                        const isComplete = item.profileStatus === "Lengkap";
                        const isSelected = item.id === selectedId;

                        return (
                            <TableRow
                                key={item.id}
                                className={`border-b border-slate-100 align-middle transition-colors ${
                                    isSelected ? "bg-indigo-50/50" : "hover:bg-slate-50/70"
                                }`}
                            >
                                <TableCell className="px-3 py-2.5 whitespace-normal">
                                    <div className="flex items-center gap-2.5">
                                        <div className="size-7 rounded-md bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                                            {getInitials(item.name)}
                                        </div>
                                        <span className="text-sm font-medium text-slate-900 leading-snug">
                      {item.name}
                    </span>
                                    </div>
                                </TableCell>

                                <TableCell className="px-3 py-2.5 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                                    {item.np}
                                </TableCell>

                                <TableCell className="px-3 py-2.5 text-sm text-slate-700 whitespace-normal leading-snug">
                                    {item.position}
                                </TableCell>

                                <TableCell className="px-3 py-2.5 text-xs font-medium text-slate-800 tabular-nums whitespace-nowrap">
                                    {item.grade}
                                </TableCell>

                                <TableCell className="px-3 py-2.5 whitespace-nowrap">
                                    <Badge
                                        variant="outline"
                                        className={
                                            isComplete
                                                ? "rounded-md bg-emerald-50 text-emerald-700 border-emerald-200 font-medium"
                                                : "rounded-md bg-slate-100 text-slate-600 border-slate-200 font-normal"
                                        }
                                    >
                                        {isComplete ? "✓ Lengkap" : "Belum diisi"}
                                    </Badge>
                                </TableCell>

                                <TableCell className="px-3 py-2.5 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                                    {item.learningPathSummary}
                                </TableCell>

                                <TableCell className="px-3 py-2.5 text-right whitespace-nowrap">
                                    <div className="inline-flex items-center justify-end gap-1.5">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant={isComplete ? "default" : "outline"}
                                            onClick={() => onSelectEmployee(item)}
                                            className={
                                                isComplete
                                                    ? "h-8 px-3 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium cursor-pointer"
                                                    : "h-8 px-3 rounded-md border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-medium cursor-pointer"
                                            }
                                        >
                                            {isComplete ? "Kelola" : "Lengkapi"}
                                        </Button>

                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon-sm"
                                            onClick={() => onDelete(item)}
                                            aria-label={`Hapus ${item.name}`}
                                            className="rounded-md border-slate-200 text-slate-600 hover:text-destructive cursor-pointer"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        );
                    })
                )}
            </TableBody>
        </Table>
    );
}