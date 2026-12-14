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
import type { TnaProgramItem } from "@/types/tna";

interface TnaTableProps {
    items: TnaProgramItem[];
    onEdit: (item: TnaProgramItem) => void;
    onDelete: (item: TnaProgramItem) => void;
}

function formatRupiah(amount: number | null): string {
    if (amount === null) return "—";
    return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function TnaTable({ items, onEdit, onDelete }: TnaTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase w-[88px]">
                        Kode
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[230px]">
                        Nama Program
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Jenis
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Bulan
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Mode
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[115px]">
                        PIC
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                        Rencana Peserta
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[150px]">
                        Catatan
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                        HPS
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                        Total Biaya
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
                            colSpan={11}
                            className="px-3 py-10 text-center text-xs text-slate-500"
                        >
                            Tidak ada program TNA yang sesuai dengan pencarian atau filter.
                        </TableCell>
                    </TableRow>
                ) : (
                    items.map((item) => (
                        <TableRow
                            key={item.id}
                            className="border-b border-slate-100 hover:bg-slate-50/70 align-top"
                        >
                            <TableCell className="px-3 py-2.5 font-mono text-xs font-semibold text-slate-800 whitespace-nowrap">
                                {item.code}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-sm text-slate-900 whitespace-normal leading-snug">
                                {item.name}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 whitespace-nowrap">
                                <Badge
                                    variant="outline"
                                    className="rounded-md bg-slate-50 text-slate-700 border-slate-200 font-normal"
                                >
                                    {item.type}
                                </Badge>
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 whitespace-nowrap">
                                {item.month}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 whitespace-nowrap">
                                {item.mode}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 whitespace-normal leading-snug">
                                {item.pic}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs font-medium text-slate-800 text-right tabular-nums whitespace-nowrap">
                                {item.plannedParticipants !== null
                                    ? item.plannedParticipants
                                    : "—"}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-600 whitespace-normal leading-snug">
                                {item.notes}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs text-slate-700 text-right tabular-nums whitespace-nowrap">
                                {formatRupiah(item.hps)}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-xs font-medium text-slate-900 text-right tabular-nums whitespace-nowrap">
                                {formatRupiah(item.totalCost)}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-right whitespace-nowrap">
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        render={
                                            <Button
                                                variant="ghost"
                                                size="icon-sm"
                                                className="rounded-md text-slate-600 hover:text-slate-900 cursor-pointer"
                                                aria-label={`Aksi untuk program ${item.code}`}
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