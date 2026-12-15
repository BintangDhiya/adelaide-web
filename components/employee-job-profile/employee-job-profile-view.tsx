"use client";

import Link from "next/link";
import {
    CheckCircle2,
    Clock,
    Info,
    Lock,
    Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EMPLOYEE_JOB_PROFILE_DATA } from "@/data/employee-job-profile";
import type { LearningPathStatus } from "@/types/employee-job-profile";

function getLearningStatusBadgeClass(status: LearningPathStatus): string {
    switch (status) {
        case "Selesai":
            return "bg-emerald-50 text-emerald-700 border-emerald-200";
        case "Berlangsung":
            return "bg-indigo-50 text-indigo-700 border-indigo-200";
        case "Direkomendasikan":
            return "bg-purple-50 text-purple-700 border-purple-200";
    }
}

function getLearningIcon(status: LearningPathStatus) {
    switch (status) {
        case "Selesai":
            return (
                <div className="size-8 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="size-4" />
                </div>
            );
        case "Berlangsung":
            return (
                <div className="size-8 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <Clock className="size-4" />
                </div>
            );
        case "Direkomendasikan":
            return (
                <div className="size-8 rounded-full bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                    <Sparkles className="size-4" />
                </div>
            );
    }
}

export function EmployeeJobProfileView() {
    const data = EMPLOYEE_JOB_PROFILE_DATA;

    return (
        <div className="max-w-[1400px] mx-auto space-y-4">
            {/* Compact Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="text-xs text-slate-500 flex items-center gap-1.5"
                    >
                        <span>Pegawai</span>
                        <span>/</span>
                        <span className="text-slate-700 font-medium">
              Job Profile Saya
            </span>
                    </nav>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                        Job Profile Saya
                    </h1>
                </div>

                <Button
                    variant="outline"
                    size="sm"
                    render={<Link href="/employee/rekomendasi-ai" />}
                    nativeButton={false}
                    className="h-8 px-3 rounded-md border-indigo-200 bg-indigo-50/60 text-indigo-700 hover:bg-indigo-100/70 text-xs font-medium self-start sm:self-auto"
                >
                    Lihat Rekomendasi AI
                </Button>
            </div>

            {/* Position Banner (Preserving Soft Indigo-Violet Surface & Emerald Status) */}
            <div className="rounded-lg border border-indigo-100 bg-gradient-to-r from-indigo-50/80 via-purple-50/50 to-indigo-50/70 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                    <h2 className="text-lg font-semibold text-slate-900 tracking-tight mt-0.5">
                        Standar Posisi: {data.positionTitle}
                    </h2>

                <Badge
                    variant="outline"
                    className="rounded-md bg-emerald-50 text-emerald-700 border-emerald-200 font-medium self-start sm:self-center shrink-0"
                >
                    ✓ {data.statusBadge}
                </Badge>
            </div>

            {/* Info Banner */}
            <div className="rounded-lg border border-indigo-100 bg-indigo-50/60 px-4 py-3 flex items-start gap-2.5">
                <Info className="size-4 text-indigo-600 shrink-0 mt-0.5" />
                <p className="text-xs text-indigo-900 leading-relaxed">
                    {data.syncNotice}
                </p>
            </div>

            {/* Main 2-Column Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Left Column: Standar Jabatan Saya */}
                <section className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 space-y-5 h-full">
                    <div className="border-b border-slate-100 pb-3">
                        <h3 className="text-base font-semibold text-slate-900">
                            Standar Jabatan Saya
                        </h3>
                    </div>

                    <dl className="divide-y divide-slate-100 text-sm">
                        {data.requirements.map((item) => (
                            <div
                                key={item.label}
                                className="py-2.5 first:pt-0 flex items-baseline justify-between gap-4"
                            >
                                <dt className="text-xs text-slate-500 shrink-0">{item.label}</dt>
                                <dd
                                    className={`text-xs sm:text-sm font-semibold text-slate-900 text-right ${
                                        item.tabular ? "tabular-nums" : ""
                                    }`}
                                >
                                    {item.value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="border-t border-slate-100 pt-4 space-y-1.5">
                        <h4 className="text-xs font-semibold text-slate-900">
                            Peran &amp; Tugas Utama
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {data.mainDuties}
                        </p>
                    </div>

                    <div className="border-t border-slate-100 pt-4 space-y-2">
                        <h4 className="text-xs font-semibold text-slate-900">
                            Hard Skill yang Disyaratkan
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {data.requiredHardSkills.map((skill) => (
                                <Badge
                                    key={skill}
                                    variant="outline"
                                    className="rounded-md bg-slate-50 text-slate-700 border-slate-200 font-normal px-2.5 py-1 text-xs"
                                >
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Right Column: Job Fit Saya + Learning Path Saya */}
                <div className="lg:col-span-5 space-y-4">
                    {/* Job Fit Saya */}
                    <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                        <div className="border-b border-slate-100 pb-3">
                            <h3 className="text-base font-semibold text-slate-900">
                                Job Fit Saya
                            </h3>
                        </div>

                        <div className="rounded-md border border-indigo-100 bg-indigo-50/60 px-3 py-2 flex items-center gap-2 text-xs font-medium text-indigo-800">
                            <Lock className="size-3.5 text-indigo-600 shrink-0" />
                            <span>Data kandidat lain tidak dapat diakses oleh Pegawai</span>
                        </div>

                        <div className="rounded-lg bg-indigo-50/70 border border-indigo-100/80 p-4 flex items-center gap-4">
                            <div className="shrink-0">
                                <div className="text-2xl font-bold text-indigo-700 tabular-nums leading-none">
                                    {data.jobFitScore}%
                                </div>
                                <div className="text-[11px] font-medium text-indigo-600 tabular-nums mt-1">
                                    {data.criteriaMet}
                                </div>
                            </div>
                            <p className="text-xs text-slate-700 leading-relaxed">
                                {data.jobFitSummary}
                            </p>
                        </div>

                        <div className="space-y-3.5 pt-1">
                            {data.competencyBreakdown.map((item) => {
                                const isEmerald = item.tone === "emerald";
                                return (
                                    <div key={item.id} className="space-y-1.5">
                                        <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-slate-800">
                        {item.label}
                      </span>
                                            <span
                                                className={`font-semibold tabular-nums ${
                                                    isEmerald ? "text-emerald-700" : "text-indigo-700"
                                                }`}
                                            >
                        {item.score}%
                      </span>
                                        </div>
                                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-300 ${
                                                    isEmerald ? "bg-emerald-500" : "bg-indigo-600"
                                                }`}
                                                style={{ width: `${Math.min(100, item.score)}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Learning Path Saya */}
                    <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-3.5">
                        <div className="border-b border-slate-100 pb-3">
                            <h3 className="text-base font-semibold text-slate-900">
                                Learning Path Saya
                            </h3>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Rencana pelatihan &amp; pengembangan kompetensi posisi ini
                            </p>
                        </div>

                        <div className="divide-y divide-slate-100">
                            {data.learningPaths.map((lp) => (
                                <div
                                    key={lp.id}
                                    className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        {getLearningIcon(lp.status)}
                                        <span className="text-xs sm:text-sm font-medium text-slate-900 truncate">
                      {lp.title}
                    </span>
                                    </div>

                                    <Badge
                                        variant="outline"
                                        className={`rounded-md font-medium shrink-0 ${getLearningStatusBadgeClass(
                                            lp.status
                                        )}`}
                                    >
                                        {lp.status}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}