"use client";

import { BookOpen } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { GRADE_SCALES, PROFICIENCY_SCALES } from "@/data/competencies";

export function CompetencyReferenceAccordion() {
    return (
        <Accordion className="bg-white border border-slate-200 rounded-lg px-4">
            <AccordionItem value="reference-guides" className="border-none">
                <AccordionTrigger className="py-3 text-sm font-medium text-slate-800 hover:no-underline">
          <span className="inline-flex items-center gap-2">
            <BookOpen className="size-4 text-slate-500" />
            <span>
              Panduan Acuan: Skala Penguasaan (L1–L5) &amp; Skala Grade Jabatan
            </span>
          </span>
                </AccordionTrigger>
                <AccordionContent className="pb-4 pt-1 border-t border-slate-100">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-3">
                        {/* Skala Penguasaan Kompetensi (L1–L5) */}
                        <div className="space-y-2.5">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-900">
                                    Skala Penguasaan Kompetensi (L1–L5)
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Digunakan konsisten di seluruh kompetensi Inti, Kepemimpinan,
                                    dan Teknis.
                                </p>
                            </div>
                            <div className="divide-y divide-slate-100 border border-slate-200 rounded-md">
                                {PROFICIENCY_SCALES.map((item) => (
                                    <div
                                        key={item.level}
                                        className="flex items-start gap-3 px-3 py-2.5 text-sm"
                                    >
                                        <Badge
                                            variant="outline"
                                            className="font-mono text-xs tabular-nums shrink-0 mt-0.5 bg-slate-50 text-slate-700 border-slate-200"
                                        >
                                            {item.code}
                                        </Badge>
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold text-slate-900">
                                                {item.title}
                                            </p>
                                            <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Skala Grade Jabatan Peruri */}
                        <div className="space-y-2.5">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-900">
                                    Skala Grade Jabatan Peruri
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Grade 7 (Staff) sampai Grade 20 (Kepala Divisi / TPBW) sebagai
                                    acuan Target Level per jenjang.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {GRADE_SCALES.map((item) => (
                                    <div
                                        key={item.grade}
                                        className="border border-slate-200 bg-slate-50/60 rounded-md px-3 py-2"
                                    >
                                        <p className="text-xs font-semibold text-slate-900 tabular-nums">
                                            {item.grade}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            {item.title}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}