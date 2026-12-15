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
import type {
    LearningPathItemStatus,
    LearningPathStep,
    LearningPathStepFormValues,
} from "@/types/admin-job-profile";

interface LearningPathStepDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    positionTitle: string;
    editingStep: LearningPathStep | null;
    onSave: (values: LearningPathStepFormValues, existingStepId?: string) => void;
}

const LEARNING_STATUS_OPTIONS: LearningPathItemStatus[] = [
    "Wajib",
    "Rekomendasi",
];

const DEFAULT_VALUES: LearningPathStepFormValues = {
    title: "",
    subtitle: "",
    status: "Wajib",
};

export function LearningPathStepDialog({
                                           open,
                                           onOpenChange,
                                           positionTitle,
                                           editingStep,
                                           onSave,
                                       }: LearningPathStepDialogProps) {
    const [values, setValues] =
        useState<LearningPathStepFormValues>(DEFAULT_VALUES);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        if (!open) return;
        setErrorMessage("");
        if (editingStep) {
            setValues({
                title: editingStep.title,
                subtitle: editingStep.subtitle,
                status: editingStep.status,
            });
        } else {
            setValues(DEFAULT_VALUES);
        }
    }, [open, editingStep]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!values.title.trim()) {
            setErrorMessage("Nama Program wajib diisi.");
            return;
        }

        onSave(
            {
                title: values.title.trim(),
                subtitle: values.subtitle.trim() || "Pelatihan · Internal",
                status: values.status,
            },
            editingStep?.id
        );
        onOpenChange(false);
    };

    const isEditing = Boolean(editingStep);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[440px] rounded-lg border-slate-200">
                <DialogHeader>
                    <DialogTitle className="text-base font-semibold text-slate-900">
                        {isEditing
                            ? "Ubah Tahap E-Learning Path"
                            : "Tambah Tahap E-Learning Path"}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        {positionTitle}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                    <div className="space-y-1">
                        <Label htmlFor="lp-title" className="text-xs text-slate-700">
                            Nama Program
                        </Label>
                        <Input
                            id="lp-title"
                            value={values.title}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, title: e.target.value }))
                            }
                            placeholder="Contoh: Sertifikasi Manajemen Risiko"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="lp-subtitle" className="text-xs text-slate-700">
                            Tipe / Kategori
                        </Label>
                        <Input
                            id="lp-subtitle"
                            value={values.subtitle}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, subtitle: e.target.value }))
                            }
                            placeholder="Contoh: Pelatihan · Internal atau Sertifikasi"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label className="text-xs text-slate-700">Status</Label>
                        <Select
                            value={values.status}
                            onValueChange={(val) =>
                                setValues((prev) => ({
                                    ...prev,
                                    status: (val as LearningPathItemStatus) ?? "Wajib",
                                }))
                            }
                        >
                            <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                <SelectValue placeholder="Pilih Status" />
                            </SelectTrigger>
                            <SelectContent>
                                {LEARNING_STATUS_OPTIONS.map((st) => (
                                    <SelectItem key={st} value={st} className="text-xs">
                                        {st}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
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
                            className="rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs cursor-pointer"
                        >
                            {isEditing ? "Simpan Perubahan" : "Tambah"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}