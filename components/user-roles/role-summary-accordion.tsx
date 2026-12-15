"use client";

import { Shield } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ROLE_ACCESS_SUMMARY } from "@/data/user-roles";

export function RoleSummaryAccordion() {
    return (
        <Accordion className="bg-white border border-slate-200 rounded-lg px-4">
            <AccordionItem value="role-summary" className="border-none">
                <AccordionTrigger className="py-3 text-sm font-medium text-slate-800 hover:no-underline">
          <span className="inline-flex items-center gap-2">
            <Shield className="size-4 text-slate-500" />
            <span>Ringkasan Akses Sistem (Peran &amp; Hak Akses Adelaide)</span>
          </span>
                </AccordionTrigger>
                <AccordionContent className="pb-4 pt-1 border-t border-slate-100">
                    <div className="pt-3 border border-slate-200 rounded-md overflow-hidden mt-3">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                                    <TableHead className="px-3 py-2 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                                        Peran
                                    </TableHead>
                                    <TableHead className="px-3 py-2 text-xs font-semibold text-slate-600 uppercase">
                                        Cakupan Akses
                                    </TableHead>
                                    <TableHead className="px-3 py-2 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                                        Jumlah Pengguna
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {ROLE_ACCESS_SUMMARY.map((item) => (
                                    <TableRow
                                        key={item.role}
                                        className="border-b border-slate-100 last:border-none"
                                    >
                                        <TableCell className="px-3 py-2.5 text-sm font-medium text-slate-900 whitespace-nowrap">
                                            {item.role}
                                        </TableCell>
                                        <TableCell className="px-3 py-2.5 text-xs text-slate-600 whitespace-normal">
                                            {item.scope}
                                        </TableCell>
                                        <TableCell className="px-3 py-2.5 text-xs font-semibold text-slate-900 text-right tabular-nums whitespace-nowrap">
                                            {item.userCount}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}