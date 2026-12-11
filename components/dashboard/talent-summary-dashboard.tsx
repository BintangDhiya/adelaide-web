"use client";

import { useState } from "react";
import { AlertTriangle, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    JOB_GRADE_ITEMS,
    KPI_SUMMARY_ITEMS,
    PERIOD_OPTIONS,
    RECENT_ACTIVITY_ITEMS,
} from "@/data/dashboard";
import type { PeriodKey } from "@/types/dashboard";

interface TalentSummaryDashboardProps {
    breadcrumbSection: string;
    pageTitle: string;
    roleBadge?: string;
}

export function TalentSummaryDashboard({
                                           breadcrumbSection,
                                           pageTitle,
                                           roleBadge,
                                       }: TalentSummaryDashboardProps) {
    const [period, setPeriod] = useState<PeriodKey>("juli-2026");

    return (
        <div className="max-w-[1400px] mx-auto space-y-4">
            {/* Single Compact Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="text-xs text-slate-500 flex items-center gap-1.5"
                    >
                        <span>{breadcrumbSection}</span>
                        <span>/</span>
                        <span className="text-slate-700 font-medium">Dashboard</span>
                    </nav>
                    <div className="flex items-center gap-2.5 mt-0.5">
                        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                            {pageTitle}
                        </h1>
                        {roleBadge && (
                            <Badge
                                variant="outline"
                                className="rounded-md bg-slate-100 text-slate-700 border-slate-200 font-normal"
                            >
                                {roleBadge}
                            </Badge>
                        )}
                    </div>
                </div>

                <Select
                    value={period}
                    onValueChange={(val) => setPeriod((val as PeriodKey) ?? "juli-2026")}
                >
                    <SelectTrigger className="w-[150px] h-9 rounded-md bg-white border-slate-200 text-xs font-medium text-slate-800">
                        <SelectValue placeholder="Pilih Periode" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                        {PERIOD_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value} className="text-xs">
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* 4 Flat KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {KPI_SUMMARY_ITEMS.map((kpi) => {
                    const isWarning = kpi.tone === "warning";
                    const isPositive = kpi.tone === "positive";

                    return (
                        <div
                            key={kpi.id}
                            className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between gap-2"
                        >
              <span className="text-xs font-medium text-slate-500">
                {kpi.label}
              </span>
                            <div className="text-2xl font-semibold text-slate-900 tracking-tight tabular-nums">
                                {kpi.value}
                            </div>
                            <div
                                className={`flex items-center gap-1.5 text-xs font-medium ${
                                    isWarning
                                        ? "text-amber-700"
                                        : isPositive
                                            ? "text-emerald-700"
                                            : "text-slate-500"
                                }`}
                            >
                                {isWarning && (
                                    <AlertTriangle className="size-3.5 shrink-0 text-amber-600" />
                                )}
                                {isPositive && kpi.id !== "total-pegawai" && (
                                    <TrendingUp className="size-3.5 shrink-0 text-emerald-600" />
                                )}
                                <span>{kpi.trendText}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Bottom 2-Column Flat Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {/* Distribusi Job Grade */}
                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-4">
                    <div className="border-b border-slate-100 pb-3">
                        <h2 className="text-sm font-semibold text-slate-900">
                            Distribusi Job Grade
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Jumlah pegawai per tingkat grade
                        </p>
                    </div>

                    <div className="space-y-3.5">
                        {JOB_GRADE_ITEMS.map((item) => {
                            const widthPercent = Math.min(
                                100,
                                Math.round((item.count / item.max) * 100)
                            );

                            return (
                                <div
                                    key={item.grade}
                                    className="grid grid-cols-[84px_1fr_44px] items-center gap-3"
                                >
                  <span className="text-xs font-medium text-slate-600 tabular-nums">
                    {item.grade}
                  </span>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-slate-800 rounded-full transition-all duration-300"
                                            style={{ width: `${widthPercent}%` }}
                                        />
                                    </div>
                                    <span className="text-xs font-semibold text-slate-900 text-right tabular-nums">
                    {item.count}
                  </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Aktivitas Terbaru */}
                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                    <div className="border-b border-slate-100 pb-3">
                        <h2 className="text-sm font-semibold text-slate-900">
                            Aktivitas Terbaru
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Perubahan data talenta
                        </p>
                    </div>

                    <div className="divide-y divide-slate-100">
                        {RECENT_ACTIVITY_ITEMS.map((activity) => (
                            <div
                                key={activity.id}
                                className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                            >
                                <p className="text-xs text-slate-700 leading-relaxed">
                                    {activity.prefix && <span>{activity.prefix} </span>}
                                    {activity.highlight && (
                                        <span className="font-semibold text-slate-900">
                      {activity.highlight}
                    </span>
                                    )}
                                    {activity.suffix && <span> {activity.suffix}</span>}
                                </p>
                                <span className="text-xs text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                  {activity.timestamp}
                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}