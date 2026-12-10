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
import type { CompetencyItem } from "@/types/competency";

interface CompetencyTableProps {
    items: CompetencyItem[];
    onEdit: (item: CompetencyItem) => void;
    onDelete: (item: CompetencyItem) => void;
}

export function CompetencyTable({
                                    items,
                                    onEdit,
                                    onDelete,
                                }: CompetencyTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                    <TableHead className="sticky left-0 z-20 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase w-[72px]">
                        Kode
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[160px]">
                        Kompetensi
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Kategori
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[150px]">
                        Rumpun Jabatan
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Level
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[240px]">
                        Indikator Perilaku
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[160px]">
                        Pelatihan DN
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[140px]">
                        Sertifikasi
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
                            colSpan={9}
                            className="px-3 py-10 text-center text-xs text-slate-500"
                        >
                            Tidak ada data kompetensi yang sesuai dengan pencarian atau filter.
                        </TableCell>
                    </TableRow>
                ) : (
                    items.map((item) => (
                        <TableRow
                            key={item.id}
                            className="border-b border-slate-100 hover:bg-slate-50/70 align-top"
                        >
                            <TableCell className="sticky left-0 z-20 bg-white px-3 py-2.5 font-mono text-xs font-semibold text-slate-700 whitespace-nowrap">
                                {item.code}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-sm font-medium text-slate-900 whitespace-normal leading-snug">
                                {item.name}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 whitespace-nowrap">
                                <Badge
                                    variant="outline"
                                    className="rounded-md bg-slate-50 text-slate-700 border-slate-200 font-normal"
                                >
                                    {item.category}
                                </Badge>
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 whitespace-normal leading-snug">
                                {item.jobFamily}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 whitespace-nowrap">
                                <Badge
                                    variant="outline"
                                    className="rounded-md bg-slate-100 text-slate-800 border-slate-200 tabular-nums font-medium"
                                >
                                    L{item.level} &middot; {item.levelName}
                                </Badge>
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-sm text-slate-700 whitespace-normal leading-snug">
                                {item.behavioralIndicator}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 whitespace-normal leading-snug">
                                {item.domesticTraining}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-600 whitespace-normal leading-snug">
                                {item.certification}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-right whitespace-nowrap">
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        render={
                                            <Button
                                                variant="ghost"
                                                size="icon-sm"
                                                className="rounded-md text-slate-600 hover:text-slate-900 cursor-pointer"
                                                aria-label={`Aksi untuk ${item.name} Level ${item.level}`}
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