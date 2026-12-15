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
import type {
    AdminJobProfileRecord,
    EditStandardFormValues,
} from "@/types/admin-job-profile";

interface EditStandardDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    employee: AdminJobProfileRecord | null;
    onSave: (values: EditStandardFormValues) => void;
}

const DEFAULT_VALUES: EditStandardFormValues = {
    jobCode: "",
    grade: "",
    positionLevel: "",
};

export function EditStandardDialog({
                                       open,
                                       onOpenChange,
                                       employee,
                                       onSave,
                                   }: EditStandardDialogProps) {
    const [values, setValues] = useState<EditStandardFormValues>(DEFAULT_VALUES);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        if (!open || !employee) return;
        setErrorMessage("");
        setValues({
            jobCode: employee.jobCode,
            grade: String(employee.grade),
            positionLevel: employee.positionLevel,
        });
    }, [open, employee]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const parsedGrade = Number.parseInt(values.grade.trim(), 10);

        if (!values.jobCode.trim() || !values.positionLevel.trim()) {
            setErrorMessage("Kode Jabatan dan Level Jabatan wajib diisi.");
            return;
        }
        if (Number.isNaN(parsedGrade) || parsedGrade < 1) {
            setErrorMessage("Grade harus berupa angka valid.");
            return;
        }

        onSave({
            jobCode: values.jobCode.trim().toUpperCase(),
            grade: String(parsedGrade),
            positionLevel: values.positionLevel.trim(),
        });
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[440px] rounded-lg border-slate-200">
                <DialogHeader>
                    <DialogTitle className="text-base font-semibold text-slate-900">
                        Edit Standar Jabatan
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        {employee?.position}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                    <div className="space-y-1">
                        <Label htmlFor="std-job-code" className="text-xs text-slate-700">
                            Kode Jabatan
                        </Label>
                        <Input
                            id="std-job-code"
                            value={values.jobCode}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, jobCode: e.target.value }))
                            }
                            placeholder="L000300"
                            className="h-9 rounded-md font-mono text-xs uppercase tabular-nums"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="std-grade" className="text-xs text-slate-700">
                            Grade
                        </Label>
                        <Input
                            id="std-grade"
                            type="number"
                            min={1}
                            value={values.grade}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, grade: e.target.value }))
                            }
                            placeholder="19"
                            className="h-9 rounded-md text-sm tabular-nums"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="std-level" className="text-xs text-slate-700">
                            Level Jabatan
                        </Label>
                        <Input
                            id="std-level"
                            value={values.positionLevel}
                            onChange={(e) =>
                                setValues((prev) => ({
                                    ...prev,
                                    positionLevel: e.target.value,
                                }))
                            }
                            placeholder="Kepala Divisi"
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
                            className="rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs cursor-pointer"
                        >
                            Simpan Standar
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}