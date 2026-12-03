"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface TalentSummaryDashboardProps {
    screenLabel: string;
    pageTitle: string;
    roleBadge: string;
    roleBadgeClassName?: string;
}

const KPI_DATA = [
    {
        title: "TOTAL PEGAWAI",
        value: "3.069",
        subtitle: "Tersinkron dari HRIS",
        subtitleColor: "text-emerald-600",
        prefix: null,
    },
    {
        title: "TOTAL POSISI JABATAN",
        value: "312",
        subtitle: "4 posisi baru",
        subtitleColor: "text-emerald-600",
        prefix: "▲",
    },
    {
        title: "RATA-RATA JOB FIT",
        value: "78%",
        subtitle: "3% dari kuartal lalu",
        subtitleColor: "text-emerald-600",
        prefix: "▲",
    },
    {
        title: "SERTIFIKASI AKAN KADALUARSA",
        value: "23",
        subtitle: "Perlu tindak lanjut",
        subtitleColor: "text-amber-600",
        prefix: "warning",
    },
];

const JOB_GRADE_DISTRIBUTION = [
    { grade: "Grade 3–4", count: 210, max: 650 },
    { grade: "Grade 5–6", count: 402, max: 650 },
    { grade: "Grade 7–8", count: 518, max: 650 },
    { grade: "Grade 9+", count: 154, max: 650 },
];

const RECENT_ACTIVITIES = [
    {
        id: 1,
        content: (
            <>
                <strong className="font-semibold text-slate-900">Rian Saputra</strong>{" "}
                menyelesaikan sertifikasi K3 Umum
            </>
        ),
        time: "2 jam lalu",
    },
    {
        id: 2,
        content: (
            <>
                Job Profile{" "}
                <strong className="font-semibold text-slate-900">
                    Teknisi Mekanikal
                </strong>{" "}
                diperbarui
            </>
        ),
        time: "Kemarin, 15:20",
    },
    {
        id: 3,
        content: (
            <>
                <strong className="font-semibold text-slate-900">Dewi Puspita</strong>{" "}
                dipromosikan ke Grade 6
            </>
        ),
        time: "2 hari lalu",
    },
    {
        id: 4,
        content: <>AI merekomendasikan Learning Path untuk 12 pegawai</>,
        time: "3 hari lalu",
    },
];

export function TalentSummaryDashboard({
                                           screenLabel,
                                           pageTitle,
                                           roleBadge,
                                           roleBadgeClassName = "bg-indigo-50 text-indigo-600",
                                       }: TalentSummaryDashboardProps) {
    const [period, setPeriod] = useState<string | null>("juli-2026");

    return (
        <div className="max-w-[1400px] mx-auto space-y-6">
            {/* Screen Header */}
            <div>
                <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    {screenLabel}
                </p>
                <div className="flex items-center gap-3 mt-1">
                    <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                        {pageTitle}
                    </h1>
                    <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${roleBadgeClassName}`}
                    >
            {roleBadge}
          </span>
                </div>
            </div>

            {/* Main Content Wrapper */}
            <div className="bg-white/60 border border-slate-200/70 rounded-3xl p-5 sm:p-6 space-y-6">
                {/* Banner Header */}
                <div className="bg-gradient-to-r from-[#F3F5FD] to-[#F6F4FE] border border-indigo-100/80 rounded-2xl p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
            <span className="text-xs font-medium text-slate-500">
              Dashboard
            </span>
                        <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                            Ringkasan Talenta Perusahaan
                        </h2>
                    </div>

                    <Select value={period} onValueChange={setPeriod}>
                        <SelectTrigger className="w-[150px] bg-white border-slate-200 rounded-xl h-10 text-xs font-semibold text-slate-700 shadow-2xs">
                            <SelectValue placeholder="Pilih Periode" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="juli-2026">Juli 2026</SelectItem>
                            <SelectItem value="juni-2026">Juni 2026</SelectItem>
                            <SelectItem value="mei-2026">Mei 2026</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* 4 KPI Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {KPI_DATA.map((kpi) => (
                        <div
                            key={kpi.title}
                            className="bg-white rounded-2xl border border-slate-200/70 border-t-2 border-t-blue-500 p-5 shadow-2xs flex flex-col justify-between"
                        >
              <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                {kpi.title}
              </span>
                            <div className="text-3xl font-extrabold text-slate-900 my-2.5 tracking-tight">
                                {kpi.value}
                            </div>
                            <div
                                className={`flex items-center gap-1.5 text-xs font-semibold ${kpi.subtitleColor}`}
                            >
                                {kpi.prefix === "warning" && (
                                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                                )}
                                {kpi.prefix && kpi.prefix !== "warning" && (
                                    <span className="text-[10px]">{kpi.prefix}</span>
                                )}
                                <span>{kpi.subtitle}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom 2-Column Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {/* Distribusi Job Grade Card */}
                    <div className="bg-white rounded-2xl border border-slate-200/70 p-6 shadow-2xs">
                        <div className="flex items-start gap-2.5 mb-6">
                            <span className="w-1 h-5 rounded-full bg-indigo-500 mt-0.5" />
                            <div>
                                <h3 className="text-base font-bold text-slate-900">
                                    Distribusi Job Grade
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    Jumlah pegawai per tingkat grade
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            {JOB_GRADE_DISTRIBUTION.map((item) => {
                                const percentage = Math.min(
                                    100,
                                    Math.round((item.count / item.max) * 100)
                                );

                                return (
                                    <div
                                        key={item.grade}
                                        className="grid grid-cols-[85px_1fr_40px] items-center gap-4"
                                    >
                    <span className="text-xs font-medium text-slate-500">
                      {item.grade}
                    </span>

                                        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-adelaide-gradient transition-all duration-500"
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>

                                        <span className="text-xs font-bold text-slate-900 text-right">
                      {item.count}
                    </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Aktivitas Terbaru Card */}
                    <div className="bg-white rounded-2xl border border-slate-200/70 p-6 shadow-2xs">
                        <div className="flex items-start gap-2.5 mb-5">
                            <span className="w-1 h-5 rounded-full bg-indigo-500 mt-0.5" />
                            <div>
                                <h3 className="text-base font-bold text-slate-900">
                                    Aktivitas Terbaru
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    Perubahan data talenta
                                </p>
                            </div>
                        </div>

                        <div className="divide-y divide-slate-100">
                            {RECENT_ACTIVITIES.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="py-3.5 first:pt-1 last:pb-1 flex items-start gap-3"
                                >
                                    <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                                    <div>
                                        <p className="text-[13px] text-slate-700 leading-snug">
                                            {activity.content}
                                        </p>
                                        <span className="text-[11px] text-slate-400 mt-1 block">
                      {activity.time}
                    </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}