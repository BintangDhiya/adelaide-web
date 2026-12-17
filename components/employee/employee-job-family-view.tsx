"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { EMPLOYEE_JOB_FAMILY_DATA } from "@/data/employee-job-family";

export function EmployeeJobFamilyView() {
    const data = EMPLOYEE_JOB_FAMILY_DATA;

    return (
        <div className="max-w-[1400px] mx-auto space-y-4">
            {/* Compact Header */}
            <div>
                <nav
                    aria-label="Breadcrumb"
                    className="text-xs text-slate-500 flex items-center gap-1.5"
                >
                    <span>Pegawai</span>
                    <span>/</span>
                    <span className="text-slate-700 font-medium">Job Family Saya</span>
                </nav>
                <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                    Job Family Saya
                </h1>
            </div>

            {/* Hero Title Banner */}
            <section className="rounded-lg border border-indigo-100 bg-gradient-to-r from-indigo-50/85 via-purple-50/55 to-indigo-50/75 px-5 py-4">
                <p className="text-xs font-medium text-indigo-600/90">
                    Job Family Saya
                </p>
                <h2 className="text-lg font-semibold text-slate-900 tracking-tight mt-0.5">
                    Job Family: {data.jobFamilyName}
                </h2>
            </section>

            {/* Job Family Scope Card */}
            <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-3.5">
                <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-base font-semibold text-slate-900">
                        Job Family Saya
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        {data.scopeDescription}
                    </p>
                </div>

                <div className="rounded-lg border border-indigo-100/90 bg-indigo-50/55 px-4 py-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <span className="font-semibold text-indigo-700">
            {data.jobFamilyName}
          </span>{" "}
                    &mdash; {data.autoAssignmentNote}
                </div>
            </section>

            {/* Related Functional Competencies Card */}
            <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-base font-semibold text-slate-900">
                        Kompetensi Fungsional Terkait
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        {data.competencySubtitle}
                    </p>
                </div>

                <div className="rounded-lg border border-slate-200 overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-indigo-50/60 hover:bg-indigo-50/60 border-b border-slate-200">
                                <TableHead className="px-4 py-2.5 text-xs font-semibold text-slate-600 uppercase">
                                    Kompetensi Fungsional
                                </TableHead>
                                <TableHead className="px-4 py-2.5 text-xs font-semibold text-slate-600 uppercase">
                                    Sumber
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.competencies.map((item) => (
                                <TableRow
                                    key={item.id}
                                    className="border-b border-slate-100 last:border-none hover:bg-slate-50/70 transition-colors"
                                >
                                    <TableCell className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-900">
                                        {item.competency}
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-xs sm:text-sm text-slate-600">
                                        {item.source}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                    {data.footerNote}
                </p>
            </section>
        </div>
    );
}