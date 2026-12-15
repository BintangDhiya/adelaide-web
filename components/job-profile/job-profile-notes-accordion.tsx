"use client";

import { Info } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export function JobProfileNotesAccordion() {
    return (
        <Accordion className="bg-white border border-slate-200 rounded-lg px-4">
            <AccordionItem value="job-profile-guide" className="border-none">
                <AccordionTrigger className="py-3 text-sm font-medium text-slate-800 hover:no-underline">
          <span className="inline-flex items-center gap-2">
            <Info className="size-4 text-slate-500" />
            <span>Fungsi Menu &amp; Sinkronisasi Job Profile Pegawai</span>
          </span>
                </AccordionTrigger>
                <AccordionContent className="pb-4 pt-1 border-t border-slate-100">
                    <p className="text-xs text-slate-600 leading-relaxed pt-3">
                        Admin mengelola Job Profile pegawai Peruri dari halaman ini:
                        standar jabatan, hard skill, sertifikasi disyaratkan, hingga
                        e-learning path tiap posisi. Setiap perubahan pada standar posisi
                        akan tercermin pada tampilan Job Profile pegawai terkait.
                    </p>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}