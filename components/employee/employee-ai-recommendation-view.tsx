"use client";

import { AlertTriangle, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { EMPLOYEE_AI_RECOMMENDATION_DATA } from "@/data/employee-ai-recommendation";
import type { RecommendationHistoryStatus } from "@/types/employee-ai-recommendation";

function getStatusBadgeClass(status: RecommendationHistoryStatus): string {
    switch (status) {
        case "Sudah Dilihat":
            return "bg-emerald-50 text-emerald-700 border-emerald-200";
        case "Terkirim":
            return "bg-teal-50 text-teal-700 border-teal-200";
    }
}

export function EmployeeAiRecommendationView() {
    const data = EMPLOYEE_AI_RECOMMENDATION_DATA;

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
              Rekomendasi AI Saya
            </span>
                    </nav>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                            Rekomendasi AI Saya
                        </h1>
                        <Badge className="rounded-full bg-indigo-600 hover:bg-indigo-600 text-white font-medium text-[11px] px-2.5 py-0.5 inline-flex items-center gap-1">
                            <Sparkles className="size-3" />
                            <span>Didukung AI</span>
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Hero Title Banner */}
            <section className="rounded-lg border border-indigo-100 bg-gradient-to-r from-indigo-50/80 via-purple-50/50 to-indigo-50/70 px-5 py-4">
                <p className="text-xs font-medium text-indigo-600/90">
                    Rekomendasi AI Saya
                </p>
                <h2 className="text-lg font-semibold text-slate-900 tracking-tight mt-0.5">
                    {data.title}
                </h2>
            </section>

            {/* Disclaimer Notice Banner */}
            <div className="rounded-lg border border-amber-200/80 bg-orange-50/70 px-4 py-3 flex items-start gap-2.5">
                <AlertTriangle className="size-4 text-amber-700 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-950 leading-relaxed">
                    {data.disclaimer}
                </p>
            </div>

            {/* Main 2-Column Section: Job Fit + Highlight Rekomendasi AI */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                {/* Left: Job Fit Saya Saat Ini */}
                <section className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                    <div className="border-b border-slate-100 pb-3">
                        <h3 className="text-base font-semibold text-slate-900">
                            Job Fit Saya Saat Ini
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                            {data.criteriaSummary}
                        </p>
                    </div>

                    <div className="space-y-4 pt-1">
                        {data.jobFitMetrics.map((metric) => {
                            const isEmerald = metric.score > 80;
                            return (
                                <div key={metric.id} className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-800">
                      {metric.label}
                    </span>
                                        <span
                                            className={`font-semibold tabular-nums ${
                                                isEmerald ? "text-emerald-700" : "text-indigo-700"
                                            }`}
                                        >
                      {metric.score}%
                    </span>
                                    </div>
                                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-300 ${
                                                isEmerald ? "bg-emerald-500" : "bg-indigo-600"
                                            }`}
                                            style={{ width: `${Math.min(100, metric.score)}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Right: Highlight Rekomendasi AI */}
                <section className="lg:col-span-5 rounded-lg border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-purple-50/40 to-white p-5 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                        <Badge className="rounded-full bg-indigo-600 hover:bg-indigo-600 text-white font-semibold text-[11px] uppercase tracking-wide px-2.5 py-0.5 inline-flex items-center gap-1">
                            <Sparkles className="size-3" />
                            <span>Rekomendasi AI</span>
                        </Badge>

                        <p className="text-sm text-slate-800 leading-relaxed">
                            {data.highlightRecommendation.prefix}{" "}
                            <strong className="font-semibold text-slate-900">
                                {data.highlightRecommendation.programName}
                            </strong>{" "}
                            {data.highlightRecommendation.suffix}
                        </p>
                    </div>

                    <div className="space-y-1.5 pt-2">
                        <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">
                Kelengkapan Profil
              </span>
                            <span className="font-semibold text-indigo-700 tabular-nums">
                {data.highlightRecommendation.profileCompleteness}%
              </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-200/70 overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-500 transition-all duration-300"
                                style={{
                                    width: `${Math.min(
                                        100,
                                        data.highlightRecommendation.profileCompleteness
                                    )}%`,
                                }}
                            />
                        </div>
                    </div>
                </section>
            </div>

            {/* Bottom Section: Riwayat Rekomendasi untuk Saya */}
            <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="p-5 pb-3.5 border-b border-slate-100">
                    <h3 className="text-base font-semibold text-slate-900">
                        Riwayat Rekomendasi untuk Saya
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Dihasilkan otomatis oleh sistem setiap kali Job Fit Anda diperbarui
                    </p>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow className="bg-indigo-50/50 hover:bg-indigo-50/50 border-b border-slate-200">
                            <TableHead className="px-5 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap w-[160px]">
                                Tanggal
                            </TableHead>
                            <TableHead className="px-5 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[260px]">
                                Ringkasan Rekomendasi
                            </TableHead>
                            <TableHead className="px-5 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap w-[160px]">
                                Status
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.history.map((item) => (
                            <TableRow
                                key={item.id}
                                className="border-b border-slate-100 last:border-none hover:bg-slate-50/70 transition-colors"
                            >
                                <TableCell className="px-5 py-3 text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                                    {item.date}
                                </TableCell>
                                <TableCell className="px-5 py-3 text-sm text-slate-900">
                                    {item.summary}
                                </TableCell>
                                <TableCell className="px-5 py-3 whitespace-nowrap">
                                    <Badge
                                        variant="outline"
                                        className={`rounded-md font-medium ${getStatusBadgeClass(
                                            item.status
                                        )}`}
                                    >
                                        {item.status}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </section>
        </div>
    );
}