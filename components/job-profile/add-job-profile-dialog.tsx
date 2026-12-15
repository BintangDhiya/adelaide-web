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
import type { AddJobProfileFormValues } from "@/types/admin-job-profile";

interface AddJobProfileDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCreate: (values: AddJobProfileFormValues) => void;
}

const DEFAULT_VALUES: AddJobProfileFormValues = {
    nameOrTitle: "",
    category: "",
    notes: "",
};

export function AddJobProfileDialog({
                                        open,
                                        onOpenChange,
                                        onCreate,
                                    }: AddJobProfileDialogProps) {
    const [values, setValues] = useState<AddJobProfileFormValues>(DEFAULT_VALUES);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        if (!open) return;
        setValues(DEFAULT_VALUES);
        setErrorMessage("");
    }, [open]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!values.nameOrTitle.trim()) {
            setErrorMessage("Nama / Judul wajib diisi.");
            return;
        }

        onCreate({
            nameOrTitle: values.nameOrTitle.trim(),
            category: values.category.trim(),
            notes: values.notes.trim(),
        });
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[440px] rounded-lg border-slate-200">
                <DialogHeader>
                    <DialogTitle className="text-base font-semibold text-slate-900">
                        Tambah Job Profile
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Lengkapi data di bawah ini
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                    <div className="space-y-1">
                        <Label htmlFor="jp-title" className="text-xs text-slate-700">
                            Nama / Judul
                        </Label>
                        <Input
                            id="jp-title"
                            value={values.nameOrTitle}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, nameOrTitle: e.target.value }))
                            }
                            placeholder="Contoh: Budi Santoso — Senior Engineer"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="jp-category" className="text-xs text-slate-700">
                            Kategori
                        </Label>
                        <Input
                            id="jp-category"
                            value={values.category}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, category: e.target.value }))
                            }
                            placeholder="Contoh: Direktorat SDM, Teknologi & Informasi"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="jp-notes" className="text-xs text-slate-700">
                            Keterangan
                        </Label>
                        <Input
                            id="jp-notes"
                            value={values.notes}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, notes: e.target.value }))
                            }
                            placeholder="Catatan tambahan job profile"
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
                            Simpan Data
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}