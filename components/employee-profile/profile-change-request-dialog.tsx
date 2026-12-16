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
import type { ProfileChangeRequestValues } from "@/types/employee-profile";

interface ProfileChangeRequestDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmitRequest: (values: ProfileChangeRequestValues) => void;
}

const DEFAULT_VALUES: ProfileChangeRequestValues = {
    fieldName: "",
    newValue: "",
    reason: "",
};

export function ProfileChangeRequestDialog({
                                               open,
                                               onOpenChange,
                                               onSubmitRequest,
                                           }: ProfileChangeRequestDialogProps) {
    const [values, setValues] =
        useState<ProfileChangeRequestValues>(DEFAULT_VALUES);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        if (!open) return;
        setValues(DEFAULT_VALUES);
        setErrorMessage("");
    }, [open]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!values.fieldName.trim() || !values.newValue.trim()) {
            setErrorMessage("Field yang diubah dan Nilai baru wajib diisi.");
            return;
        }

        onSubmitRequest({
            fieldName: values.fieldName.trim(),
            newValue: values.newValue.trim(),
            reason: values.reason.trim(),
        });
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[440px] rounded-lg border-slate-200">
                <DialogHeader>
                    <DialogTitle className="text-base font-semibold text-slate-900">
                        Ajukan Perubahan Data
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Permintaan akan diteruskan ke Admin untuk disetujui
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                    <div className="space-y-1">
                        <Label htmlFor="req-field" className="text-xs text-slate-700">
                            Field yang diubah
                        </Label>
                        <Input
                            id="req-field"
                            value={values.fieldName}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, fieldName: e.target.value }))
                            }
                            placeholder="Contoh: Tanggal Lahir atau Unit Kerja"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="req-value" className="text-xs text-slate-700">
                            Nilai baru
                        </Label>
                        <Input
                            id="req-value"
                            value={values.newValue}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, newValue: e.target.value }))
                            }
                            placeholder="Masukkan data terbaru"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="req-reason" className="text-xs text-slate-700">
                            Alasan
                        </Label>
                        <Input
                            id="req-reason"
                            value={values.reason}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, reason: e.target.value }))
                            }
                            placeholder="Jelaskan alasan pengajuan perubahan data"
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
                            Kirim Pengajuan
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}