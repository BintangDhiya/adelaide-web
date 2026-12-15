"use client";

import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { CertificationSchemeItem } from "@/types/certification-scheme";

interface CertificationSchemeTableProps {
    items: CertificationSchemeItem[];
    onEdit: (item: CertificationSchemeItem) => void;
    onDelete: (item: CertificationSchemeItem) => void;
}

export function CertificationSchemeTable({
                                             items,
                                             onEdit,
                                             onDelete,
                                         }: CertificationSchemeTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[140px]">
                        Direktorat
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Job Code
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[180px]">
                        Nama Jabatan
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Grade
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[230px]">
                        Skema Kompetensi
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Level KKNI
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[130px]">
                        Keterangan
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right w-[56px]">
                        Aksi
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {items.length === 0 ? (
                    <TableRow>
                        <TableCell
                            colSpan={8}
                            className="px-3 py-10 text-center text-xs text-slate-500"
                        >
                            Tidak ada data jabatan atau skema kompetensi yang sesuai.
                        </TableCell>
                    </TableRow>
                ) : (
                    items.map((item) => (
                        <TableRow
                            key={item.id}
                            className="border-b border-slate-100 hover:bg-slate-50/70 align-top"
                        >
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 whitespace-normal leading-snug">
                                {item.directorate || "—"}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 font-mono text-xs font-semibold text-slate-800 tabular-nums whitespace-nowrap">
                                {item.jobCode}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-sm font-medium text-slate-900 whitespace-normal leading-snug">
                                {item.positionName}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 tabular-nums whitespace-nowrap">
                                {item.grade}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 whitespace-normal leading-snug">
                                {item.competencyScheme}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs font-medium text-slate-800 tabular-nums whitespace-nowrap">
                                {item.kkniLevel}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 whitespace-nowrap">
                                {item.notes && item.notes !== "—" ? (
                                    <Badge
                                        variant="outline"
                                        className="rounded-md bg-slate-50 text-slate-700 border-slate-200 font-normal"
                                    >
                                        {item.notes}
                                    </Badge>
                                ) : (
                                    <span className="text-xs text-slate-400">—</span>
                                )}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-right whitespace-nowrap">
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        render={
                                            <Button
                                                variant="ghost"
                                                size="icon-sm"
                                                className="rounded-md text-slate-600 hover:text-slate-900 cursor-pointer"
                                                aria-label={`Aksi untuk ${item.jobCode} ${item.positionName}`}
                                            />
                                        }
                                    >
                                        <MoreHorizontal className="size-4" />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-36 rounded-md">
                                        <DropdownMenuItem
                                            onClick={() => onEdit(item)}
                                            className="text-xs cursor-pointer"
                                        >
                                            <Pencil className="size-3.5 mr-1.5" />
                                            Ubah Data
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            variant="destructive"
                                            onClick={() => onDelete(item)}
                                            className="text-xs cursor-pointer"
                                        >
                                            <Trash2 className="size-3.5 mr-1.5" />
                                            Hapus
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    );
}