"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { ProfileChangeRequestDialog } from "@/components/employee-profile/profile-change-request-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EMPLOYEE_PROFILE_DATA } from "@/data/employee-profile";
import type {
    ProfileChangeRequestValues,
    ProfileMetricCard,
    SubmittedChangeRequest,
} from "@/types/employee-profile";

function getMetricValueTone(tone: ProfileMetricCard["tone"]): string {
    switch (tone) {
        case "emerald":
            return "text-emerald-700";
        case "amber":
            return "text-amber-700";
        case "indigo":
            return "text-slate-900";
    }
}

function getMetricSubtitleTone(tone: ProfileMetricCard["tone"]): string {
    switch (tone) {
        case "emerald":
            return "text-emerald-600 font-medium";
        case "amber":
            return "text-amber-700 font-medium";
        case "indigo":
            return "text-slate-500";
    }
}

export function EmployeeProfileView() {
    const data = EMPLOYEE_PROFILE_DATA;
    const [requestDialogOpen, setRequestDialogOpen] = useState(false);
    const [submittedRequests, setSubmittedRequests] = useState<
        SubmittedChangeRequest[]
    >([]);

    const handleAddChangeRequest = (values: ProfileChangeRequestValues) => {
        const entry: SubmittedChangeRequest = {
            ...values,
            id: `req-${Date.now()}`,
            submittedAt: "Baru saja",
        };
        setSubmittedRequests((prev) => [entry, ...prev]);
    };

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
                    <span className="text-slate-700 font-medium">Profil Saya</span>
                </nav>
                <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                    Profil Saya
                </h1>
            </div>

            {/* Hero Profile Banner */}
            <section className="rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600 text-white px-5 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="size-14 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-base font-semibold tracking-wide shrink-0 tabular-nums">
                        {data.initials}
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight leading-tight">
                            {data.name}
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-1.5 text-xs">
                            <div>
                <span className="text-[10px] uppercase tracking-wider text-indigo-100/80 block">
                  NP / NIP
                </span>
                                <span className="font-semibold tabular-nums">
                  {data.np}
                </span>
                            </div>

                            <div>
                <span className="text-[10px] uppercase tracking-wider text-indigo-100/80 block">
                  Tanggal Lahir
                </span>
                                <span className="font-semibold">{data.birthDate}</span>
                            </div>

                            <div>
                <span className="text-[10px] uppercase tracking-wider text-indigo-100/80 block">
                  Unit Kerja
                </span>
                                <span className="font-semibold">{data.workUnit}</span>
                            </div>
                        </div>

                        <div className="pt-0.5">
              <span className="inline-flex items-center rounded-md bg-white/15 border border-white/20 px-2.5 py-0.5 text-xs font-medium text-white">
                {data.positionTitle}
              </span>
                        </div>
                    </div>
                </div>

                <Button
                    type="button"
                    onClick={() => setRequestDialogOpen(true)}
                    className="h-9 px-4 rounded-md bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs font-medium self-start lg:self-center shrink-0 cursor-pointer"
                >
                    Ajukan Perubahan Data
                </Button>
            </section>

            {/* Submitted Change Request Feedback (Shown Only When Submitted) */}
            {submittedRequests.length > 0 && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="size-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div className="text-xs text-emerald-950">
              <span className="font-semibold">
                Pengajuan perubahan data terkirim ke Admin:
              </span>{" "}
                            <span className="font-medium">
                {submittedRequests[0].fieldName}
              </span>{" "}
                            &rarr;{" "}
                            <span className="font-semibold">
                {submittedRequests[0].newValue}
              </span>
                            {submittedRequests[0].reason ? (
                                <span className="text-emerald-800">
                  {" "}
                                    ({submittedRequests[0].reason})
                </span>
                            ) : null}
                        </div>
                    </div>
                    <span className="text-[11px] font-medium text-emerald-700 shrink-0 tabular-nums">
            {submittedRequests[0].submittedAt}
          </span>
                </div>
            )}

            {/* 4 Summary Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {data.metrics.map((metric) => (
                    <div
                        key={metric.id}
                        className="bg-white border border-indigo-100/90 rounded-lg p-4 space-y-1.5"
                    >
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                            {metric.label}
                        </p>
                        <p
                            className={`text-2xl font-bold tracking-tight tabular-nums ${getMetricValueTone(
                                metric.tone
                            )}`}
                        >
                            {metric.value}
                        </p>
                        <p className={`text-xs ${getMetricSubtitleTone(metric.tone)}`}>
                            {metric.subtitle}
                        </p>
                    </div>
                ))}
            </div>

            {/* Sync Info Banner */}
            <div className="rounded-lg border border-indigo-100 bg-indigo-50/60 px-4 py-3 flex items-start gap-2.5">
                <Lock className="size-4 text-indigo-600 shrink-0 mt-0.5" />
                <p className="text-xs text-indigo-900 leading-relaxed">
                    {data.syncNotice}
                </p>
            </div>

            {/* Bottom 2-Column Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Left: Pendidikan Terakhir, Training & Sertifikasi */}
                <section className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-5 space-y-5">
                    <div className="border-b border-slate-100 pb-3">
                        <h3 className="text-base font-semibold text-slate-900">
                            Pendidikan Terakhir
                        </h3>
                    </div>

                    <dl className="divide-y divide-slate-100 text-xs sm:text-sm">
                        <div className="py-2 first:pt-0 flex items-center justify-between gap-4">
                            <dt className="text-slate-500">Job Family</dt>
                            <dd className="font-semibold text-slate-900">{data.jobFamily}</dd>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-4">
                            <dt className="text-slate-500">Jenjang</dt>
                            <dd className="font-semibold text-slate-900">
                                {data.educationLevel}
                            </dd>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-4">
                            <dt className="text-slate-500">Institusi</dt>
                            <dd className="font-semibold text-slate-900">
                                {data.institution}
                            </dd>
                        </div>
                        <div className="py-2 last:pb-0 flex items-center justify-between gap-4">
                            <dt className="text-slate-500">Tahun Lulus</dt>
                            <dd className="font-semibold text-slate-900 tabular-nums">
                                {data.graduationYear}
                            </dd>
                        </div>
                    </dl>

                    <div className="border-t border-slate-100 pt-4 space-y-2.5">
                        <h4 className="text-xs font-semibold text-slate-900">
                            Training / Pelatihan
                        </h4>
                        <div className="space-y-2">
                            {data.trainings.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                                >
                                    <span className="text-slate-700">{item.title}</span>
                                    <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                    {item.year}
                  </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4 space-y-2">
                        <h4 className="text-xs font-semibold text-slate-900">
                            Sertifikasi Profesi
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {data.certifications.map((cert) => (
                                <Badge
                                    key={cert}
                                    variant="outline"
                                    className="rounded-md bg-indigo-50/70 text-indigo-700 border-indigo-200 font-medium px-2.5 py-1 text-xs"
                                >
                                    {cert}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Right: Riwayat Penugasan */}
                <section className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                    <div className="border-b border-slate-100 pb-3">
                        <h3 className="text-base font-semibold text-slate-900">
                            Riwayat Penugasan
                        </h3>
                    </div>

                    <div className="space-y-5 pt-1">
                        {data.assignments.map((item, idx) => {
                            const isLast = idx === data.assignments.length - 1;
                            return (
                                <div key={item.id} className="relative flex gap-3.5">
                                    {!isLast && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute left-[7px] top-4 bottom-[-14px] w-px bg-slate-200"
                                        />
                                    )}

                                    <span
                                        className={`mt-1 size-4 rounded-full border-2 flex items-center justify-center shrink-0 z-10 bg-white ${
                                            item.isCurrent
                                                ? "border-indigo-600"
                                                : "border-slate-300"
                                        }`}
                                    >
                    <span
                        className={`size-1.5 rounded-full ${
                            item.isCurrent ? "bg-indigo-600" : "bg-slate-400"
                        }`}
                    />
                  </span>

                                    <div className="min-w-0 space-y-0.5">
                                        <p className="text-[11px] font-medium text-slate-400 tabular-nums">
                                            {item.period}
                                        </p>
                                        <p className="text-sm font-semibold text-slate-900">
                                            {item.roleTitle}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {item.unitSubtitle}
                                        </p>
                                        {item.jobProfileHref && (
                                            <div className="pt-1">
                                                <Link
                                                    href={item.jobProfileHref}
                                                    className="text-xs font-medium text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
                                                >
                                                    <span>Lihat Job Profile</span>
                                                    <span aria-hidden="true">&rarr;</span>
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>

            {/* Change Request Modal */}
            <ProfileChangeRequestDialog
                open={requestDialogOpen}
                onOpenChange={setRequestDialogOpen}
                onSubmitRequest={handleAddChangeRequest}
            />
        </div>
    );
}