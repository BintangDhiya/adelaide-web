"use client";

import { useMemo, useRef, useState } from "react";
import { Plus, Search } from "lucide-react";
import { AddJobProfileDialog } from "@/components/job-profile/add-job-profile-dialog";
import { EditStandardDialog } from "@/components/job-profile/edit-standard-dialog";
import { JobProfileDetailSection } from "@/components/job-profile/job-profile-detail-section";
import { JobProfileEmployeeTable } from "@/components/job-profile/job-profile-employee-table";
import { JobProfileNotesAccordion } from "@/components/job-profile/job-profile-notes-accordion";
import { LearningPathStepDialog } from "@/components/job-profile/learning-path-step-dialog";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    INITIAL_ADMIN_JOB_PROFILES,
    JOB_PROFILE_DIRECTORATES,
} from "@/data/admin-job-profile";
import type {
    AddJobProfileFormValues,
    AdminJobProfileRecord,
    EditStandardFormValues,
    LearningPathStep,
    LearningPathStepFormValues,
} from "@/types/admin-job-profile";

function formatStepSummary(steps: LearningPathStep[]): string {
    if (steps.length === 0) return "Belum disusun";
    const completedCount = steps.filter((s) => s.kind === "done").length;
    return `${steps.length} tahap · ${completedCount} selesai`;
}

export function AdminJobProfileView() {
    const [records, setRecords] = useState<AdminJobProfileRecord[]>(
        INITIAL_ADMIN_JOB_PROFILES
    );
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDirectorate, setSelectedDirectorate] =
        useState<string>("Semua Direktorat");

    const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(
        null
    );

    const [addModalOpen, setAddModalOpen] = useState(false);
    const [deletingRecord, setDeletingRecord] =
        useState<AdminJobProfileRecord | null>(null);

    // Learning path step modal state
    const [stepModalOpen, setStepModalOpen] = useState(false);
    const [stepTargetEmployee, setStepTargetEmployee] =
        useState<AdminJobProfileRecord | null>(null);
    const [editingStep, setEditingStep] = useState<LearningPathStep | null>(null);

    // Edit standard modal state
    const [standardModalOpen, setStandardModalOpen] = useState(false);
    const [standardTargetEmployee, setStandardTargetEmployee] =
        useState<AdminJobProfileRecord | null>(null);

    const detailSectionRef = useRef<HTMLDivElement | null>(null);

    const filteredRecords = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return records.filter((item) => {
            const matchesDirectorate =
                selectedDirectorate === "Semua Direktorat" ||
                item.directorate === selectedDirectorate;

            const matchesSearch =
                !q ||
                item.name.toLowerCase().includes(q) ||
                item.np.toLowerCase().includes(q) ||
                item.position.toLowerCase().includes(q);

            return matchesDirectorate && matchesSearch;
        });
    }, [records, searchQuery, selectedDirectorate]);

    const selectedEmployee = useMemo(
        () => records.find((item) => item.id === selectedEmployeeId) ?? null,
        [records, selectedEmployeeId]
    );

    const handleSelectFromTable = (item: AdminJobProfileRecord) => {
        setSelectedEmployeeId(item.id);
        detailSectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
        });
    };

    const handleCreateRecord = (values: AddJobProfileFormValues) => {
        const initialSteps: LearningPathStep[] = [
            {
                id: `lp-${Date.now()}`,
                title: "Orientasi Job Profile Baru",
                subtitle: "Pelatihan · Internal",
                status: "Rekomendasi",
                kind: "spark",
            },
        ];

        const newRecord: AdminJobProfileRecord = {
            id: `jp-${Date.now()}`,
            name: values.nameOrTitle,
            np: String(Math.floor(7000 + Math.random() * 2900)),
            position: values.notes || "Fungsional / Staf Operasional",
            directorate: values.category || JOB_PROFILE_DIRECTORATES[0],
            grade: 15,
            profileStatus: "Belum diisi",
            learningPathSummary: formatStepSummary(initialSteps),
            jobCode: "L000900",
            positionLevel: "Fungsional Muda",
            interviewStatus: "Perlu Dilengkapi",
            hardSkills: ["Pemahaman proses kerja", "Koordinasi lintas unit"],
            requiredCertifications: ["Safety Awareness"],
            learningSteps: initialSteps,
        };

        setRecords((prev) => [newRecord, ...prev]);
        setSelectedEmployeeId(newRecord.id);
    };

    const handleConfirmDelete = () => {
        if (!deletingRecord) return;
        setRecords((prev) => prev.filter((item) => item.id !== deletingRecord.id));
        if (selectedEmployeeId === deletingRecord.id) {
            setSelectedEmployeeId(null);
        }
        setDeletingRecord(null);
    };

    const handleSaveLearningStep = (
        values: LearningPathStepFormValues,
        existingStepId?: string
    ) => {
        if (!stepTargetEmployee) return;

        setRecords((prev) =>
            prev.map((emp) => {
                if (emp.id !== stepTargetEmployee.id) return emp;

                let nextSteps: LearningPathStep[];
                if (existingStepId) {
                    nextSteps = emp.learningSteps.map((st) =>
                        st.id === existingStepId
                            ? {
                                ...st,
                                title: values.title,
                                subtitle: values.subtitle,
                                status: values.status,
                            }
                            : st
                    );
                } else {
                    const createdStep: LearningPathStep = {
                        id: `lp-${Date.now()}`,
                        title: values.title,
                        subtitle: values.subtitle,
                        status: values.status,
                        kind: values.status === "Wajib" ? "progress" : "spark",
                    };
                    nextSteps = [...emp.learningSteps, createdStep];
                }

                return {
                    ...emp,
                    learningSteps: nextSteps,
                    learningPathSummary: formatStepSummary(nextSteps),
                };
            })
        );
    };

    const handleDeleteLearningStep = (
        employee: AdminJobProfileRecord,
        stepToDelete: LearningPathStep
    ) => {
        setRecords((prev) =>
            prev.map((emp) => {
                if (emp.id !== employee.id) return emp;
                const nextSteps = emp.learningSteps.filter(
                    (st) => st.id !== stepToDelete.id
                );
                return {
                    ...emp,
                    learningSteps: nextSteps,
                    learningPathSummary: formatStepSummary(nextSteps),
                };
            })
        );
    };

    const handleSaveStandard = (values: EditStandardFormValues) => {
        if (!standardTargetEmployee) return;
        const nextGrade = Number.parseInt(values.grade, 10);

        setRecords((prev) =>
            prev.map((emp) =>
                emp.id === standardTargetEmployee.id
                    ? {
                        ...emp,
                        jobCode: values.jobCode,
                        grade: Number.isNaN(nextGrade) ? emp.grade : nextGrade,
                        positionLevel: values.positionLevel,
                        profileStatus: "Lengkap",
                    }
                    : emp
            )
        );
    };

    return (
        <div className="max-w-[1400px] mx-auto space-y-4">
            {/* Single Compact Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="text-xs text-slate-500 flex items-center gap-1.5"
                    >
                        <span>Admin</span>
                        <span>/</span>
                        <span className="text-slate-700 font-medium">Job Profile</span>
                    </nav>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                        Manajemen Job Profile &mdash; Seluruh Pegawai Peruri
                    </h1>
                </div>

                <Button
                    type="button"
                    onClick={() => setAddModalOpen(true)}
                    className="h-9 px-3.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium self-start sm:self-auto cursor-pointer"
                >
                    <Plus className="size-4 mr-1" />
                    <span>Tambah Job Profile</span>
                </Button>
            </div>

            {/* Collapsible Menu Notes (Closed by Default) */}
            <JobProfileNotesAccordion />

            {/* Unified Toolbar + Employee Table */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="p-3 border-b border-slate-200 space-y-2.5">
                    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
                        <div className="relative flex-1">
                            <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <Input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama, NP, atau jabatan..."
                                className="h-9 pl-9 rounded-md border-slate-200 text-sm text-slate-800 placeholder:text-slate-400"
                            />
                        </div>

                        <Select
                            value={selectedDirectorate}
                            onValueChange={(val) =>
                                setSelectedDirectorate(val ?? "Semua Direktorat")
                            }
                        >
                            <SelectTrigger className="w-full md:w-[270px] h-9 rounded-md border-slate-200 text-xs font-medium text-slate-800">
                                <SelectValue placeholder="Semua Direktorat" />
                            </SelectTrigger>
                            <SelectContent className="rounded-md">
                                <SelectItem value="Semua Direktorat" className="text-xs">
                                    Semua Direktorat
                                </SelectItem>
                                {JOB_PROFILE_DIRECTORATES.map((dir) => (
                                    <SelectItem key={dir} value={dir} className="text-xs">
                                        {dir}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <p className="text-xs text-slate-500 tabular-nums">
                        Menampilkan {filteredRecords.length} dari {records.length} pegawai
                        Peruri
                    </p>
                </div>

                <JobProfileEmployeeTable
                    items={filteredRecords}
                    selectedId={selectedEmployeeId}
                    onSelectEmployee={handleSelectFromTable}
                    onDelete={(item) => setDeletingRecord(item)}
                />
            </div>

            {/* Cari Pegawai + Detail Section */}
            <div ref={detailSectionRef}>
                <JobProfileDetailSection
                    employees={records}
                    selectedEmployee={selectedEmployee}
                    onSelectEmployee={(item) => setSelectedEmployeeId(item.id)}
                    onAddLearningStep={(emp) => {
                        setStepTargetEmployee(emp);
                        setEditingStep(null);
                        setStepModalOpen(true);
                    }}
                    onEditLearningStep={(emp, step) => {
                        setStepTargetEmployee(emp);
                        setEditingStep(step);
                        setStepModalOpen(true);
                    }}
                    onDeleteLearningStep={handleDeleteLearningStep}
                    onEditStandard={(emp) => {
                        setStandardTargetEmployee(emp);
                        setStandardModalOpen(true);
                    }}
                />
            </div>

            {/* Add Job Profile Dialog */}
            <AddJobProfileDialog
                open={addModalOpen}
                onOpenChange={setAddModalOpen}
                onCreate={handleCreateRecord}
            />

            {/* Add / Edit Learning Path Step Dialog */}
            <LearningPathStepDialog
                open={stepModalOpen}
                onOpenChange={setStepModalOpen}
                positionTitle={stepTargetEmployee?.position ?? ""}
                editingStep={editingStep}
                onSave={handleSaveLearningStep}
            />

            {/* Edit Standard Dialog */}
            <EditStandardDialog
                open={standardModalOpen}
                onOpenChange={setStandardModalOpen}
                employee={standardTargetEmployee}
                onSave={handleSaveStandard}
            />

            {/* Delete Employee Job Profile Confirmation Dialog */}
            <Dialog
                open={Boolean(deletingRecord)}
                onOpenChange={(open) => {
                    if (!open) setDeletingRecord(null);
                }}
            >
                <DialogContent className="sm:max-w-[400px] rounded-lg border-slate-200">
                    <DialogHeader>
                        <DialogTitle className="text-base font-semibold text-slate-900">
                            Hapus Data Job Profile
                        </DialogTitle>
                        <DialogDescription className="text-xs text-slate-500">
                            Apakah Anda yakin ingin menghapus data job profile milik{" "}
                            <strong className="font-semibold text-slate-800">
                                {deletingRecord?.name}
                            </strong>{" "}
                            (NP{" "}
                            <span className="font-mono tabular-nums">
                {deletingRecord?.np}
              </span>
                            )?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeletingRecord(null)}
                            className="rounded-md text-xs cursor-pointer"
                        >
                            Batal
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={handleConfirmDelete}
                            className="rounded-md text-xs cursor-pointer"
                        >
                            Hapus
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}