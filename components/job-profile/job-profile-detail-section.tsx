"use client";

import { useMemo, useState } from "react";
import {
    CheckCircle2,
    ChevronRight,
    Clock,
    Pencil,
    Plus,
    Search,
    Sparkles,
    Trash2,
    UserRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type {
    AdminJobProfileRecord,
    LearningPathStep,
} from "@/types/admin-job-profile";

interface JobProfileDetailSectionProps {
    employees: AdminJobProfileRecord[];
    selectedEmployee: AdminJobProfileRecord | null;
    onSelectEmployee: (item: AdminJobProfileRecord) => void;
    onAddLearningStep: (employee: AdminJobProfileRecord) => void;
    onEditLearningStep: (
        employee: AdminJobProfileRecord,
        step: LearningPathStep
    ) => void;
    onDeleteLearningStep: (
        employee: AdminJobProfileRecord,
        step: LearningPathStep
    ) => void;
    onEditStandard: (employee: AdminJobProfileRecord) => void;
}

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "PG";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function renderStepIcon(kind: LearningPathStep["kind"]) {
    switch (kind) {
        case "done":
            return (
                <div className="size-8 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="size-4" />
                </div>
            );
        case "progress":
            return (
                <div className="size-8 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                    <Clock className="size-4" />
                </div>
            );
        case "spark":
            return (
                <div className="size-8 rounded-lg bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center shrink-0">
                    <Sparkles className="size-4" />
                </div>
            );
    }
}

function getStepBadgeClass(status: LearningPathStep["status"]): string {
    switch (status) {
        case "Wajib":
            return "bg-emerald-50 text-emerald-700 border-emerald-200";
        case "Rekomendasi":
            return "bg-purple-50 text-purple-700 border-purple-200";
    }
}

export function JobProfileDetailSection({
                                            employees,
                                            selectedEmployee,
                                            onSelectEmployee,
                                            onAddLearningStep,
                                            onEditLearningStep,
                                            onDeleteLearningStep,
                                            onEditStandard,
                                        }: JobProfileDetailSectionProps) {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCandidates = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return employees;
        return employees.filter(
            (emp) =>
                emp.name.toLowerCase().includes(q) ||
                emp.np.toLowerCase().includes(q) ||
                emp.position.toLowerCase().includes(q)
        );
    }, [employees, searchQuery]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Left: Cari Pegawai */}
            <section className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                <div>
                    <h2 className="text-sm font-semibold text-slate-900">Cari Pegawai</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Cari nama, NP, atau jabatan — klik salah satu untuk melihat
                        Standar Jabatan &amp; E-Learning Path-nya di sebelah kanan
                    </p>
                </div>

                <div className="relative">
                    <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <Input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari nama, NP, atau jabatan..."
                        className="h-9 pl-9 rounded-md border-slate-200 text-sm text-slate-800 placeholder:text-slate-400"
                    />
                </div>

                <p className="text-xs text-slate-500 tabular-nums">
                    Menampilkan {filteredCandidates.length} dari {employees.length}{" "}
                    pegawai
                </p>

                <div className="space-y-2">
                    {filteredCandidates.length === 0 ? (
                        <div className="rounded-md border border-dashed border-slate-200 py-8 px-3 text-center text-xs text-slate-500">
                            Pegawai tidak ditemukan.
                        </div>
                    ) : (
                        filteredCandidates.map((emp) => {
                            const isActive = selectedEmployee?.id === emp.id;
                            return (
                                <button
                                    key={emp.id}
                                    type="button"
                                    onClick={() => onSelectEmployee(emp)}
                                    className={`w-full text-left rounded-lg border px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                                        isActive
                                            ? "border-indigo-500 bg-indigo-50/40"
                                            : "border-slate-200 bg-white hover:bg-slate-50"
                                    }`}
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div
                                            className={`size-8 rounded-md text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums ${
                                                isActive
                                                    ? "bg-indigo-100 text-indigo-700"
                                                    : "bg-slate-100 text-slate-700"
                                            }`}
                                        >
                                            {getInitials(emp.name)}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-slate-900 truncate">
                                                {emp.name}
                                            </p>
                                            <p className="text-xs text-slate-500 truncate tabular-nums mt-0.5">
                                                {emp.position} &middot; Grade {emp.grade}
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronRight
                                        className={`size-4 shrink-0 ${
                                            isActive ? "text-indigo-600" : "text-slate-400"
                                        }`}
                                    />
                                </button>
                            );
                        })
                    )}
                </div>
            </section>

            {/* Right: Detail Standar Jabatan & E-Learning Path */}
            <section className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5">
                {!selectedEmployee ? (
                    <div className="min-h-[280px] flex flex-col items-center justify-center text-center px-4 py-10 space-y-2.5">
                        <div className="size-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                            <UserRound className="size-5" />
                        </div>
                        <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                            Pilih salah satu pegawai di sebelah kiri untuk melihat Standar
                            Jabatan &amp; E-Learning Path-nya di sini.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-5">
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3.5">
                            <div>
                                <h2 className="text-base font-semibold text-slate-900">
                                    {selectedEmployee.position}
                                </h2>
                                <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                                    NP {selectedEmployee.np} &middot; {selectedEmployee.name}
                                </p>
                            </div>
                            <Badge
                                variant="outline"
                                className="rounded-md bg-emerald-50 text-emerald-700 border-emerald-200 font-medium"
                            >
                                ✓ {selectedEmployee.interviewStatus}
                            </Badge>
                        </div>

                        {/* 3 Summary Metric Boxes */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <div className="rounded-md bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-500 uppercase block">
                  Kode Jabatan
                </span>
                                <span className="text-sm font-semibold text-slate-900 font-mono tabular-nums mt-0.5 block">
                  {selectedEmployee.jobCode}
                </span>
                            </div>

                            <div className="rounded-md bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-500 uppercase block">
                  Grade
                </span>
                                <span className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5 block">
                  {selectedEmployee.grade}
                </span>
                            </div>

                            <div className="rounded-md bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                <span className="text-[11px] font-medium text-slate-500 uppercase block">
                  Level Jabatan
                </span>
                                <span className="text-sm font-semibold text-slate-900 mt-0.5 block">
                  {selectedEmployee.positionLevel}
                </span>
                            </div>
                        </div>

                        {/* Hard Skill / Keahlian Utama */}
                        <div className="space-y-2">
                            <h3 className="text-xs font-semibold text-slate-900">
                                Hard Skill / Keahlian Utama
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {selectedEmployee.hardSkills.map((skill) => (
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

                        {/* Sertifikasi Disyaratkan */}
                        <div className="space-y-2">
                            <h3 className="text-xs font-semibold text-slate-900">
                                Sertifikasi Disyaratkan
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {selectedEmployee.requiredCertifications.map((cert) => (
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

                        {/* E-Learning Path Posisi Ini */}
                        <div className="space-y-2.5 pt-1">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="text-xs font-semibold text-slate-900">
                                    E-Learning Path Posisi Ini
                                </h3>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon-sm"
                                    onClick={() => onAddLearningStep(selectedEmployee)}
                                    aria-label="Tambah Tahap E-Learning Path"
                                    className="rounded-md border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                                >
                                    <Plus className="size-4" />
                                </Button>
                            </div>

                            <div className="divide-y divide-slate-100 border border-slate-200 rounded-md px-3">
                                {selectedEmployee.learningSteps.length === 0 ? (
                                    <p className="py-6 text-center text-xs text-slate-500">
                                        Belum ada tahap e-learning path pada posisi ini.
                                    </p>
                                ) : (
                                    selectedEmployee.learningSteps.map((step) => (
                                        <div
                                            key={step.id}
                                            className="py-2.5 flex items-center justify-between gap-3"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                {renderStepIcon(step.kind)}
                                                <div className="min-w-0">
                                                    <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                                                        {step.title}
                                                    </p>
                                                    <p className="text-xs text-slate-500 truncate mt-0.5">
                                                        {step.subtitle}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-1.5 shrink-0">
                                                <Badge
                                                    variant="outline"
                                                    className={`rounded-md font-medium ${getStepBadgeClass(
                                                        step.status
                                                    )}`}
                                                >
                                                    {step.status}
                                                </Badge>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="icon-xs"
                                                    onClick={() =>
                                                        onEditLearningStep(selectedEmployee, step)
                                                    }
                                                    aria-label={`Ubah ${step.title}`}
                                                    className="rounded-md border-slate-200 text-slate-600 hover:text-slate-900 cursor-pointer"
                                                >
                                                    <Pencil className="size-3" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="icon-xs"
                                                    onClick={() =>
                                                        onDeleteLearningStep(selectedEmployee, step)
                                                    }
                                                    aria-label={`Hapus ${step.title}`}
                                                    className="rounded-md border-slate-200 text-slate-600 hover:text-destructive cursor-pointer"
                                                >
                                                    <Trash2 className="size-3" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Edit Standar Action */}
                        <div className="pt-1">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => onEditStandard(selectedEmployee)}
                                className="h-8 px-3 rounded-md border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800 cursor-pointer"
                            >
                                <Pencil className="size-3.5 mr-1.5" />
                                <span>Edit Standar</span>
                            </Button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}