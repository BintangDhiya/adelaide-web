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
import {
    COMPETENCY_CATEGORIES,
    JOB_FAMILIES,
    LEVEL_NAME_MAP,
} from "@/data/competencies";
import type {
    CompetencyCategory,
    CompetencyFormValues,
    CompetencyItem,
    CompetencyLevelNumber,
} from "@/types/competency";

interface CompetencyFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingItem: CompetencyItem | null;
    onSave: (values: CompetencyFormValues, existingId?: string) => void;
}

const DEFAULT_FORM_VALUES: CompetencyFormValues = {
    code: "",
    name: "",
    category: "Inti (AKHLAK)",
    jobFamily: "SEMUA KARYAWAN",
    level: 1,
    levelName: "Dasar",
    behavioralIndicator: "",
    domesticTraining: "",
    certification: "—",
};

export function CompetencyFormDialog({
                                         open,
                                         onOpenChange,
                                         editingItem,
                                         onSave,
                                     }: CompetencyFormDialogProps) {
    const [values, setValues] = useState<CompetencyFormValues>(DEFAULT_FORM_VALUES);
    const [errorMessage, setErrorMessage] = useState<string>("");

    useEffect(() => {
        if (!open) return;
        setErrorMessage("");
        if (editingItem) {
            setValues({
                code: editingItem.code,
                name: editingItem.name,
                category: editingItem.category,
                jobFamily: editingItem.jobFamily,
                level: editingItem.level,
                levelName: editingItem.levelName,
                behavioralIndicator: editingItem.behavioralIndicator,
                domesticTraining: editingItem.domesticTraining,
                certification: editingItem.certification,
            });
        } else {
            setValues(DEFAULT_FORM_VALUES);
        }
    }, [open, editingItem]);

    const handleLevelChange = (raw: string | null) => {
        const parsed = Number(raw ?? 1) as CompetencyLevelNumber;
        setValues((prev) => ({
            ...prev,
            level: parsed,
            levelName: LEVEL_NAME_MAP[parsed] ?? prev.levelName,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!values.code.trim() || !values.name.trim() || !values.behavioralIndicator.trim()) {
            setErrorMessage("Kode, Kompetensi, dan Indikator Perilaku wajib diisi.");
            return;
        }

        onSave(
            {
                ...values,
                code: values.code.trim().toUpperCase(),
                name: values.name.trim(),
                levelName: values.levelName.trim() || LEVEL_NAME_MAP[values.level],
                behavioralIndicator: values.behavioralIndicator.trim(),
                domesticTraining: values.domesticTraining.trim() || "—",
                certification: values.certification.trim() || "—",
            },
            editingItem?.id
        );
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[540px] rounded-lg border-slate-200">
                <DialogHeader>
                    <DialogTitle className="text-base font-semibold text-slate-900">
                        {editingItem ? "Ubah Data Kompetensi" : "Tambah Data"}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Lengkapi data di bawah ini, lalu klik Simpan Data.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="comp-code" className="text-xs text-slate-700">
                                Kode
                            </Label>
                            <Input
                                id="comp-code"
                                value={values.code}
                                onChange={(e) =>
                                    setValues((prev) => ({ ...prev, code: e.target.value }))
                                }
                                placeholder="INT"
                                className="h-9 rounded-md font-mono text-xs uppercase"
                            />
                        </div>

                        <div className="space-y-1.5 sm:col-span-2">
                            <Label htmlFor="comp-name" className="text-xs text-slate-700">
                                Kompetensi
                            </Label>
                            <Input
                                id="comp-name"
                                value={values.name}
                                onChange={(e) =>
                                    setValues((prev) => ({ ...prev, name: e.target.value }))
                                }
                                placeholder="Amanah (Integritas)"
                                className="h-9 rounded-md text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label className="text-xs text-slate-700">Kategori</Label>
                            <Select
                                value={values.category}
                                onValueChange={(val) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        category: (val as CompetencyCategory) ?? "Inti (AKHLAK)",
                                    }))
                                }
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                    <SelectValue placeholder="Pilih Kategori" />
                                </SelectTrigger>
                                <SelectContent>
                                    {COMPETENCY_CATEGORIES.map((cat) => (
                                        <SelectItem key={cat} value={cat} className="text-xs">
                                            {cat}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1.5">
                            <Label className="text-xs text-slate-700">Rumpun Jabatan</Label>
                            <Select
                                value={values.jobFamily}
                                onValueChange={(val) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        jobFamily: val ?? "SEMUA KARYAWAN",
                                    }))
                                }
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                    <SelectValue placeholder="Pilih Rumpun Jabatan" />
                                </SelectTrigger>
                                <SelectContent>
                                    {JOB_FAMILIES.map((jf) => (
                                        <SelectItem key={jf} value={jf} className="text-xs">
                                            {jf}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label className="text-xs text-slate-700">Level</Label>
                            <Select
                                value={String(values.level)}
                                onValueChange={handleLevelChange}
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs tabular-nums">
                                    <SelectValue placeholder="Pilih Level" />
                                </SelectTrigger>
                                <SelectContent>
                                    {([1, 2, 3, 4, 5] as CompetencyLevelNumber[]).map((lvl) => (
                                        <SelectItem
                                            key={lvl}
                                            value={String(lvl)}
                                            className="text-xs tabular-nums"
                                        >
                                            Level {lvl} ({LEVEL_NAME_MAP[lvl]})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1.5">
                            <Label
                                htmlFor="comp-level-name"
                                className="text-xs text-slate-700"
                            >
                                Nama Level
                            </Label>
                            <Input
                                id="comp-level-name"
                                value={values.levelName}
                                onChange={(e) =>
                                    setValues((prev) => ({ ...prev, levelName: e.target.value }))
                                }
                                placeholder="Dasar"
                                className="h-9 rounded-md text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="comp-indicator" className="text-xs text-slate-700">
                            Indikator Perilaku
                        </Label>
                        <textarea
                            id="comp-indicator"
                            rows={3}
                            value={values.behavioralIndicator}
                            onChange={(e) =>
                                setValues((prev) => ({
                                    ...prev,
                                    behavioralIndicator: e.target.value,
                                }))
                            }
                            placeholder="Deskripsikan indikator perilaku yang terukur..."
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="comp-training" className="text-xs text-slate-700">
                                Pelatihan DN
                            </Label>
                            <Input
                                id="comp-training"
                                value={values.domesticTraining}
                                onChange={(e) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        domesticTraining: e.target.value,
                                    }))
                                }
                                placeholder="Induksi Kode Etik & Nilai AKHLAK"
                                className="h-9 rounded-md text-sm"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="comp-cert" className="text-xs text-slate-700">
                                Sertifikasi
                            </Label>
                            <Input
                                id="comp-cert"
                                value={values.certification}
                                onChange={(e) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        certification: e.target.value,
                                    }))
                                }
                                placeholder="Internal — Budaya AKHLAK atau —"
                                className="h-9 rounded-md text-sm"
                            />
                        </div>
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