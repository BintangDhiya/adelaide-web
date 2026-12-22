"use client";

import { useMemo, useState } from "react";
import {
    ArrowLeftRight,
    CheckCircle2,
    Send,
    Users,
    Target,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    buildPermataSummary,
    computeJobFitScore,
    INITIAL_JOB_FIT_PROFILES,
    TARGET_POSITIONS,
} from "@/data/job-fit";
import type {
    JobFitCandidateProfile,
    PermataSyncSummary,
    TnaPriority,
} from "@/types/job-fit";
import { JobFitScoreDonut } from "@/components/job-fit/job-fit-score-donut";

type ViewMode = "candidate" | "reverse";

function formatIdr(value: number): string {
    return `Rp ${value.toLocaleString("id-ID")}`;
}

function getPriorityBadgeClass(priority: TnaPriority): string {
    switch (priority) {
        case "High":
            return "bg-rose-50 text-rose-700 border-rose-200";
        case "Medium":
            return "bg-amber-50 text-amber-700 border-amber-200";
        case "Low":
            return "bg-slate-100 text-slate-700 border-slate-200";
    }
}

export function JobFitView() {
    const [profiles, setProfiles] = useState<JobFitCandidateProfile[]>(
        INITIAL_JOB_FIT_PROFILES
    );
    const [mode, setMode] = useState<ViewMode>("candidate");

    const [selectedCandidateId, setSelectedCandidateId] = useState<string>(
        INITIAL_JOB_FIT_PROFILES[0].id
    );
    const [selectedPositionId, setSelectedPositionId] = useState<string>(
        INITIAL_JOB_FIT_PROFILES[0].targetPositionId
    );

    const [syncSummary, setSyncSummary] = useState<PermataSyncSummary | null>(
        null
    );
    const [syncModalOpen, setSyncModalOpen] = useState(false);

    const activeProfile = useMemo(() => {
        return (
            profiles.find((p) => p.id === selectedCandidateId) ?? profiles[0]
        );
    }, [profiles, selectedCandidateId]);

    const activeScore = useMemo(
        () => computeJobFitScore(activeProfile),
        [activeProfile]
    );

    const totalGapPoints = useMemo(() => {
        return activeProfile.gapRows.reduce(
            (acc, row) => acc + Math.abs(Math.min(0, row.gap)),
            0
        );
    }, [activeProfile]);

    const reverseCandidates = useMemo(() => {
        return profiles
            .map((p) => {
                const isExactTarget = p.targetPositionId === selectedPositionId;
                const baseScore = computeJobFitScore(p);
                const adjustedScore = isExactTarget
                    ? baseScore
                    : Math.max(45, baseScore - 9);
                const openGaps = p.gapRows.filter((g) => g.gap < 0).length;
                return { profile: p, score: adjustedScore, openGaps, isExactTarget };
            })
            .sort((a, b) => b.score - a.score);
    }, [profiles, selectedPositionId]);

    const handleSyncToPermata = () => {
        const summary = buildPermataSummary(activeProfile);
        setSyncSummary(summary);
        setProfiles((prev) =>
            prev.map((item) =>
                item.id === activeProfile.id
                    ? {
                        ...item,
                        lastSyncedAt: summary.syncedAt,
                        lastSyncedScore: summary.jobFitScore,
                    }
                    : item
            )
        );
        setSyncModalOpen(true);
    };

    const handleTogglePlan = (recId: string) => {
        setProfiles((prev) =>
            prev.map((item) => {
                if (item.id !== activeProfile.id) return item;
                return {
                    ...item,
                    recommendations: item.recommendations.map((rec) =>
                        rec.id === recId
                            ? { ...rec, addedToPlan: !rec.addedToPlan }
                            : rec
                    ),
                };
            })
        );
    };

    const technicalContribution = activeProfile.technicalScore * 0.5;
    const behavioralContribution = activeProfile.behavioralScore * 0.25;
    const certificationContribution = activeProfile.certificationScore * 0.25;

    return (
        <div className="max-w-[1400px] mx-auto space-y-4">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="text-xs text-slate-500 flex items-center gap-1.5"
                    >
                        <span>Admin</span>
                        <span>/</span>
                        <span className="text-slate-700 font-medium">Job Fit</span>
                    </nav>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                        Job Fit &amp; Analisis TNA
                    </h1>
                </div>

                {/* Mode Toggle: Candidate Fit vs Reverse Job Fit */}
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 self-start sm:self-auto">
                    <button
                        type="button"
                        onClick={() => setMode("candidate")}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                            mode === "candidate"
                                ? "bg-indigo-600 text-white"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        <Target className="size-3.5" />
                        <span>Per Karyawan</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode("reverse")}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                            mode === "reverse"
                                ? "bg-indigo-600 text-white"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        <ArrowLeftRight className="size-3.5" />
                        <span>Reverse Job Fit</span>
                    </button>
                </div>
            </div>

            {mode === "candidate" ? (
                <>
                    {/* Header Karyawan & Target Jabatan */}
                    <section className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                            <div className="space-y-1">
                                <label className="text-[11px] font-medium text-slate-500 uppercase">
                                    Karyawan
                                </label>
                                <Select
                                    value={activeProfile.id}
                                    onValueChange={(val) => {
                                        if (!val) return;
                                        setSelectedCandidateId(val);
                                        const found = profiles.find((p) => p.id === val);
                                        if (found) setSelectedPositionId(found.targetPositionId);
                                    }}
                                >
                                    <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {profiles.map((p) => (
                                            <SelectItem key={p.id} value={p.id} className="text-xs">
                                                {p.name} ({p.currentUnit})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[11px] font-medium text-slate-500 uppercase">
                                    Target Jabatan
                                </label>
                                <Select
                                    value={selectedPositionId}
                                    onValueChange={(val) => {
                                        if (val) setSelectedPositionId(val);
                                    }}
                                >
                                    <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {TARGET_POSITIONS.map((pos) => (
                                            <SelectItem
                                                key={pos.id}
                                                value={pos.id}
                                                className="text-xs"
                                            >
                                                {pos.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 self-end mb-1">
                            {activeProfile.lastSyncedAt && (
                                <span className="text-[11px] text-emerald-700 tabular-nums">
                                    Tersinkron ke Permata ({activeProfile.lastSyncedScore}%)
                                </span>
                            )}
                            <Button
                                type="button"
                                onClick={handleSyncToPermata}
                                className="h-9 px-3.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium cursor-pointer"
                            >
                                <Send className="size-3.5 mr-1.5" />
                                <span>Kirim Skor ke Succession Plan (Permata)</span>
                            </Button>
                        </div>
                    </section>

                    {/* Kartu Skor + Matriks Gap */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                        {/* Kartu Skor Kecocokan */}
                        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                            <div className="flex items-center justify-between gap-2">
                                <h2 className="text-sm font-semibold text-slate-900">Job Fit Score</h2>
                                <Badge
                                    variant="outline"
                                    className="rounded-md bg-emerald-50 text-emerald-700 border-emerald-200 tabular-nums"
                                >
                                    +{activeProfile.deltaFromLastTraining}% dari pelatihan lalu
                                </Badge>
                            </div>

                            <JobFitScoreDonut
                                score={activeScore}
                                technicalContribution={technicalContribution}
                                behavioralContribution={behavioralContribution}
                                certificationContribution={certificationContribution}
                            />

                            <dl className="space-y-2 text-xs border-t border-slate-100 pt-3">
                                <div className="flex items-center justify-between">
                                    <dt className="text-slate-600">Skor Teknis (bobot 50%)</dt>
                                    <dd className="font-semibold text-slate-900 tabular-nums">
                                        {activeProfile.technicalScore}%
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between">
                                    <dt className="text-slate-600">Skor Perilaku (bobot 25%)</dt>
                                    <dd className="font-semibold text-slate-900 tabular-nums">
                                        {activeProfile.behavioralScore}%
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between">
                                    <dt className="text-slate-600">Skor Sertifikasi (bobot 25%)</dt>
                                    <dd className="font-semibold text-slate-900 tabular-nums">
                                        {activeProfile.certificationScore}%
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between">
                                    <dt className="text-slate-600">Total Gap Terbuka</dt>
                                    <dd className="font-semibold text-slate-900 tabular-nums">
                                        {totalGapPoints} level
                                    </dd>
                                </div>
                            </dl>

                            {/* Keterangan Formula */}
                            <div className="rounded-md bg-slate-50 border border-slate-200 p-3 space-y-1.5 text-[11px]">
                                <p className="font-semibold text-slate-800">Formula Perhitungan</p>
                                <p className="font-mono text-slate-700 leading-relaxed">
                                    Score = (0.50 × Teknis) + (0.25 × Perilaku) + (0.25 × Sertifikasi)
                                </p>
                                <p className="text-slate-600 tabular-nums">
                                    Perhitungan saat ini: (0.50 × {activeProfile.technicalScore}) + (0.25 ×{" "}
                                    {activeProfile.behavioralScore}) + (0.25 ×{" "}
                                    {activeProfile.certificationScore}) ={" "}
                                    <span className="font-semibold text-slate-900">
                {(
                    technicalContribution +
                    behavioralContribution +
                    certificationContribution
                ).toFixed(2)}{" "}
                                        → {activeScore}%
            </span>
                                </p>
                            </div>

                            <p className="text-[11px] text-slate-500">
                                Detail gap & TNA dikelola di Adelaide; Permata hanya menerima ringkasan
                                skor kecocokan.
                            </p>
                        </section>

                        {/* Matriks Gap Kompetensi & Sertifikasi */}
                        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-lg overflow-hidden">
                            <div className="p-4 border-b border-slate-200">
                                <h2 className="text-sm font-semibold text-slate-900">
                                    Matriks Gap Kompetensi &amp; Sertifikasi
                                </h2>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Perbandingan Required vs Owned beserta topik coaching bila
                                    relevan
                                </p>
                            </div>

                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                                        <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase">
                                            Kompetensi / Sertifikasi
                                        </TableHead>
                                        <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                                            Req
                                        </TableHead>
                                        <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                                            Owned
                                        </TableHead>
                                        <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                                            Gap
                                        </TableHead>
                                        <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase">
                                            Status &amp; Coaching
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {activeProfile.gapRows.map((row) => (
                                        <TableRow
                                            key={row.id}
                                            className="border-b border-slate-100 align-top"
                                        >
                                            <TableCell className="px-3 py-2.5">
                                                <p className="text-sm font-medium text-slate-900">
                                                    {row.competencyName}
                                                </p>
                                                <p className="text-[11px] text-slate-500">
                                                    {row.category}
                                                </p>
                                            </TableCell>
                                            <TableCell className="px-3 py-2.5 text-xs tabular-nums">
                                                L{row.requiredLevel}
                                            </TableCell>
                                            <TableCell className="px-3 py-2.5 text-xs tabular-nums">
                                                L{row.currentLevel}
                                            </TableCell>
                                            <TableCell className="px-3 py-2.5 text-xs font-semibold tabular-nums">
                                                {row.gap}
                                            </TableCell>
                                            <TableCell className="px-3 py-2.5 space-y-1">
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        row.status === "Met"
                                                            ? "rounded-md bg-emerald-50 text-emerald-700 border-emerald-200"
                                                            : row.status === "Coaching"
                                                                ? "rounded-md bg-indigo-50 text-indigo-700 border-indigo-200"
                                                                : "rounded-md bg-amber-50 text-amber-700 border-amber-200"
                                                    }
                                                >
                                                    {row.status}
                                                </Badge>
                                                {row.coachingTopic && (
                                                    <p className="text-[11px] text-slate-600">
                                                        Coaching: {row.coachingTopic}
                                                    </p>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </section>
                    </div>

                    {/* Panel Rekomendasi TNA */}
                    <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                        <div className="p-4 border-b border-slate-200">
                            <h2 className="text-sm font-semibold text-slate-900">
                                Rekomendasi TNA Terintegrasi
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Pelatihan/sertifikasi untuk menutup gap beserta penyelenggara,
                                estimasi biaya, dan prioritas
                            </p>
                        </div>

                        <Table>
                            <TableHeader>
                                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase">
                                        Program
                                    </TableHead>
                                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase">
                                        Penyelenggara
                                    </TableHead>
                                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                                        Estimasi Biaya
                                    </TableHead>
                                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                                        Prioritas
                                    </TableHead>
                                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                                        Aksi
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {activeProfile.recommendations.map((rec) => (
                                    <TableRow key={rec.id} className="border-b border-slate-100">
                                        <TableCell className="px-3 py-2.5">
                                            <p className="text-sm font-medium text-slate-900">
                                                {rec.courseName}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                Menutup gap: {rec.closesGap}
                                            </p>
                                        </TableCell>
                                        <TableCell className="px-3 py-2.5 text-xs text-slate-700">
                                            {rec.provider}
                                        </TableCell>
                                        <TableCell className="px-3 py-2.5 text-xs font-medium text-slate-900 text-right tabular-nums whitespace-nowrap">
                                            {formatIdr(rec.estimatedCostIdr)}
                                        </TableCell>
                                        <TableCell className="px-3 py-2.5 whitespace-nowrap">
                                            <Badge
                                                variant="outline"
                                                className={`rounded-md ${getPriorityBadgeClass(
                                                    rec.priority
                                                )}`}
                                            >
                                                {rec.priority}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="px-3 py-2.5 text-right whitespace-nowrap">
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant={rec.addedToPlan ? "secondary" : "outline"}
                                                onClick={() => handleTogglePlan(rec.id)}
                                                className="h-8 px-2.5 rounded-md text-xs cursor-pointer"
                                            >
                                                {rec.addedToPlan ? "Masuk Rencana" : "Add to Plan"}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </section>
                </>
            ) : (
                /* Reverse Job Fit / Pencarian Kandidat */
                <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                    <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1.5">
                                <Users className="size-4 text-slate-600" />
                                <span>Pencarian Kandidat Berdasarkan Jabatan</span>
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Urutan kandidat berdasarkan skor kecocokan terhadap jabatan
                                target
                            </p>
                        </div>

                        <div className="w-full sm:w-[290px]">
                            <Select
                                value={selectedPositionId}
                                onValueChange={(val) => {
                                    if (val) setSelectedPositionId(val);
                                }}
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {TARGET_POSITIONS.map((pos) => (
                                        <SelectItem key={pos.id} value={pos.id} className="text-xs">
                                            {pos.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                                <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase">
                                    Kandidat
                                </TableHead>
                                <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase">
                                    Unit Saat Ini
                                </TableHead>
                                <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right">
                                    Skor Job Fit
                                </TableHead>
                                <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right">
                                    Gap Terbuka
                                </TableHead>
                                <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right">
                                    Aksi
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reverseCandidates.map(({ profile, score, openGaps }) => (
                                <TableRow key={profile.id} className="border-b border-slate-100">
                                    <TableCell className="px-3 py-2.5 text-sm font-medium text-slate-900">
                                        {profile.name}{" "}
                                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                                            NP {profile.np}
                                        </span>
                                    </TableCell>
                                    <TableCell className="px-3 py-2.5 text-xs text-slate-700">
                                        {profile.currentUnit} · Grade {profile.currentGrade}
                                    </TableCell>
                                    <TableCell className="px-3 py-2.5 text-sm font-semibold text-slate-900 text-right tabular-nums">
                                        {score}%
                                    </TableCell>
                                    <TableCell className="px-3 py-2.5 text-xs text-slate-700 text-right tabular-nums">
                                        {openGaps} item
                                    </TableCell>
                                    <TableCell className="px-3 py-2.5 text-right">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => {
                                                setSelectedCandidateId(profile.id);
                                                setMode("candidate");
                                            }}
                                            className="h-8 px-2.5 rounded-md text-xs cursor-pointer"
                                        >
                                            Buka Detail
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </section>
            )}

            {/* Modal Ringkasan Sinkronisasi ke Permata (Skor Saja) */}
            <Dialog open={syncModalOpen} onOpenChange={setSyncModalOpen}>
                <DialogContent className="sm:max-w-[420px] rounded-lg border-slate-200">
                    <DialogHeader>
                        <DialogTitle className="text-base font-semibold text-slate-900 inline-flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-emerald-600" />
                            <span>Ringkasan Skor Terkirim ke Permata</span>
                        </DialogTitle>
                        <DialogDescription className="text-xs text-slate-500">
                            Hanya ringkasan skor yang dikirim (detail gap &amp; TNA tetap di
                            Adelaide).
                        </DialogDescription>
                    </DialogHeader>

                    {syncSummary && (
                        <dl className="divide-y divide-slate-100 border border-slate-200 rounded-md px-3 text-xs">
                            <div className="py-2 flex justify-between gap-3">
                                <dt className="text-slate-500">Karyawan</dt>
                                <dd className="font-medium text-slate-900">
                                    {syncSummary.employeeName} (NP {syncSummary.employeeNp})
                                </dd>
                            </div>
                            <div className="py-2 flex justify-between gap-3">
                                <dt className="text-slate-500">Target Jabatan</dt>
                                <dd className="font-medium text-slate-900">
                                    {syncSummary.targetPosition}
                                </dd>
                            </div>
                            <div className="py-2 flex justify-between gap-3">
                                <dt className="text-slate-500">Skor Job Fit</dt>
                                <dd className="font-semibold text-slate-900 tabular-nums">
                                    {syncSummary.jobFitScore}% ({syncSummary.readinessTier})
                                </dd>
                            </div>
                            <div className="py-2 flex justify-between gap-3">
                                <dt className="text-slate-500">Waktu Sinkron</dt>
                                <dd className="text-slate-700 tabular-nums">
                                    {syncSummary.syncedAt}
                                </dd>
                            </div>
                        </dl>
                    )}

                    <DialogFooter>
                        <Button
                            type="button"
                            onClick={() => setSyncModalOpen(false)}
                            className="rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs cursor-pointer"
                        >
                            Tutup
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}