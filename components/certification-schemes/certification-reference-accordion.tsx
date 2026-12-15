"use client";

import { Info } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
    SAMPLE_CERTIFICATION_HISTORY,
    SAMPLE_TRAINING_HISTORY,
} from "@/data/certification-schemes";

export function CertificationReferenceAccordion() {
    return (
        <Accordion className="bg-white border border-slate-200 rounded-lg px-4">
            <AccordionItem value="scheme-notes" className="border-none">
                <AccordionTrigger className="py-3 text-sm font-medium text-slate-800 hover:no-underline">
          <span className="inline-flex items-center gap-2">
            <Info className="size-4 text-slate-500" />
            <span>
              Informasi Acuan Jabatan &amp; Contoh Riwayat Sertifikasi Pegawai
            </span>
          </span>
                </AccordionTrigger>
                <AccordionContent className="pb-4 pt-1 border-t border-slate-100 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 text-xs">
                        <div className="border border-slate-200 rounded-md p-3 bg-slate-50/50 space-y-1">
                            <p className="font-semibold text-slate-900">Isi Data</p>
                            <p className="text-slate-600 leading-relaxed">
                                Job Code, Nama Jabatan, Grade, Skema Kompetensi (KKNI / Okupasi
                                Khusus / PRL) &amp; Level KKNI per jabatan dikelompokkan
                                berdasarkan direktorat struktur organisasi.
                            </p>
                        </div>
                        <div className="border border-slate-200 rounded-md p-3 bg-slate-50/50 space-y-1">
                            <p className="font-semibold text-slate-900">Kontrol Admin</p>
                            <p className="text-slate-600 leading-relaxed">
                                Admin dapat mengubah, menambah, atau menghapus baris jabatan
                                langsung dari tabel ini sebagai acuan skema kompetensi dan
                                sertifikasi terkait.
                            </p>
                        </div>
                    </div>

                    <div className="border border-slate-200 rounded-md p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                            <div>
                                <h3 className="text-xs font-semibold text-slate-900">
                                    Riwayat Sertifikasi &amp; Pelatihan &mdash; Ahmad Kurniawan
                                    (NP 6094)
                                </h3>
                                <p className="text-[11px] text-slate-500">
                                    Contoh tautan skema kompetensi ke riwayat pengembangan
                                    perorangan
                                </p>
                            </div>
                            <Badge
                                variant="outline"
                                className="rounded-md bg-slate-50 text-slate-600 border-slate-200 font-normal"
                            >
                                Contoh Data
                            </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <p className="text-xs font-semibold text-slate-800">
                                    Historical Sertifikasi
                                </p>
                                <div className="space-y-2">
                                    {SAMPLE_CERTIFICATION_HISTORY.map((item) => (
                                        <div
                                            key={`${item.year}-${item.title}`}
                                            className="flex items-baseline gap-2.5 text-xs"
                                        >
                      <span className="font-mono text-slate-500 tabular-nums shrink-0">
                        {item.year}
                      </span>
                                            <span className="font-medium text-slate-800">
                        {item.title}
                      </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <p className="text-xs font-semibold text-slate-800">
                                    Historical Pelatihan
                                </p>
                                <div className="space-y-2">
                                    {SAMPLE_TRAINING_HISTORY.map((item) => (
                                        <div
                                            key={`${item.year}-${item.title}`}
                                            className="flex items-baseline gap-2.5 text-xs"
                                        >
                      <span className="font-mono text-slate-500 tabular-nums shrink-0">
                        {item.year}
                      </span>
                                            <span className="font-medium text-slate-800">
                        {item.title}
                      </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}