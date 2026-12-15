"use client";

import { useEffect, useState } from "react";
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
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { DIRECTORATE_OPTIONS } from "@/data/certification-schemes";
import type {
    CertificationSchemeFormValues,
    CertificationSchemeItem,
} from "@/types/certification-scheme";

interface CertificationSchemeFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingItem: CertificationSchemeItem | null;
    onSave: (values: CertificationSchemeFormValues, existingId?: string) => void;
}

const DEFAULT_VALUES: CertificationSchemeFormValues = {
    directorate: DIRECTORATE_OPTIONS[3],
    jobCode: "",
    positionName: "",
    grade: "",
    competencyScheme: "",
    kkniLevel: "",
    notes: "",
};

export function CertificationSchemeFormDialog({
                                                  open,
                                                  onOpenChange,
                                                  editingItem,
                                                  onSave,
                                              }: CertificationSchemeFormDialogProps) {
    const [values, setValues] =
        useState<CertificationSchemeFormValues>(DEFAULT_VALUES);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        if (!open) return;
        setErrorMessage("");

        if (editingItem) {
            setValues({
                directorate: editingItem.directorate || DIRECTORATE_OPTIONS[3],
                jobCode: editingItem.jobCode,
                positionName: editingItem.positionName,
                grade: editingItem.grade === "-" ? "" : editingItem.grade,
                competencyScheme:
                    editingItem.competencyScheme === "-" ? "" : editingItem.competencyScheme,
                kkniLevel: editingItem.kkniLevel === "-" ? "" : editingItem.kkniLevel,
                notes: editingItem.notes,
            });
        } else {
            setValues(DEFAULT_VALUES);
        }
    }, [open, editingItem]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!values.jobCode.trim() || !values.positionName.trim()) {
            setErrorMessage("Job Code dan Nama Jabatan wajib diisi.");
            return;
        }

        onSave(
            {
                directorate: values.directorate.trim(),
                jobCode: values.jobCode.trim().toUpperCase(),
                positionName: values.positionName.trim(),
                grade: values.grade.trim() || "-",
                competencyScheme: values.competencyScheme.trim() || "-",
                kkniLevel: values.kkniLevel.trim() || "-",
                notes: values.notes.trim() || "—",
            },
            editingItem?.id
        );
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[520px] max-h-[90vh] overflow-y-auto rounded-lg border-slate-200">
                <DialogHeader>
                    <DialogTitle className="text-base font-semibold text-slate-900">
                        {editingItem ? "Ubah Data Jabatan" : "Tambah Jabatan"}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Lengkapi data di bawah ini, lalu klik Simpan Data.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                    <div className="space-y-1">
                        <Label className="text-xs text-slate-700">Direktorat</Label>
                        <Select
                            value={values.directorate}
                            onValueChange={(val) =>
                                setValues((prev) => ({
                                    ...prev,
                                    directorate: val ?? "",
                                }))
                            }
                        >
                            <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                <SelectValue placeholder="Pilih Direktorat" />
                            </SelectTrigger>
                            <SelectContent>
                                {DIRECTORATE_OPTIONS.map((dir) => (
                                    <SelectItem key={dir} value={dir} className="text-xs">
                                        {dir}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                            <Label htmlFor="cs-job-code" className="text-xs text-slate-700">
                                Job Code
                            </Label>
                            <Input
                                id="cs-job-code"
                                value={values.jobCode}
                                onChange={(e) =>
                                    setValues((prev) => ({ ...prev, jobCode: e.target.value }))
                                }
                                placeholder="Q000200"
                                className="h-9 rounded-md font-mono text-xs uppercase"
                            />
                        </div>

                        <div className="space-y-1 sm:col-span-2">
                            <Label htmlFor="cs-position" className="text-xs text-slate-700">
                                Nama Jabatan
                            </Label>
                            <Input
                                id="cs-position"
                                value={values.positionName}
                                onChange={(e) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        positionName: e.target.value,
                                    }))
                                }
                                placeholder="Nama jabatan"
                                className="h-9 rounded-md text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <Label htmlFor="cs-grade" className="text-xs text-slate-700">
                                Grade
                            </Label>
                            <Input
                                id="cs-grade"
                                value={values.grade}
                                onChange={(e) =>
                                    setValues((prev) => ({ ...prev, grade: e.target.value }))
                                }
                                placeholder="17 atau -"
                                className="h-9 rounded-md text-sm tabular-nums"
                            />
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="cs-kkni" className="text-xs text-slate-700">
                                Level KKNI
                            </Label>
                            <Input
                                id="cs-kkni"
                                value={values.kkniLevel}
                                onChange={(e) =>
                                    setValues((prev) => ({ ...prev, kkniLevel: e.target.value }))
                                }
                                placeholder="7"
                                className="h-9 rounded-md text-sm tabular-nums"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="cs-scheme" className="text-xs text-slate-700">
                            Skema Kompetensi
                        </Label>
                        <Input
                            id="cs-scheme"
                            value={values.competencyScheme}
                            onChange={(e) =>
                                setValues((prev) => ({
                                    ...prev,
                                    competencyScheme: e.target.value,
                                }))
                            }
                            placeholder="Skema KKNI / Okupasi Khusus / PRL"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="cs-notes" className="text-xs text-slate-700">
                            Keterangan
                        </Label>
                        <Input
                            id="cs-notes"
                            value={values.notes}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, notes: e.target.value }))
                            }
                            placeholder="KKNI / Okupasi Khusus / KKNI atau PRL"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    {errorMessage && (
                        <p className="text-xs font-medium text-destructive">
                            {errorMessage}
                        </p>
                    )}

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            className="rounded-md text-xs cursor-pointer"
                        >
                            Batal
                        </Button>
                        <Button
                            type="submit"
                            className="rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs cursor-pointer"
                        >
                            Simpan Data
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}