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
    SYSTEM_ROLE_OPTIONS,
    USER_STATUS_OPTIONS,
} from "@/data/user-roles";
import type {
    SystemRole,
    SystemUserFormValues,
    SystemUserItem,
    UserAccountStatus,
} from "@/types/user-role";

interface SystemUserFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingUser: SystemUserItem | null;
    onSave: (values: SystemUserFormValues, existingId?: string) => void;
}

const DEFAULT_VALUES: SystemUserFormValues = {
    name: "",
    position: "",
    np: "",
    role: "Karyawan / User",
    status: "Active",
};

export function SystemUserFormDialog({
                                         open,
                                         onOpenChange,
                                         editingUser,
                                         onSave,
                                     }: SystemUserFormDialogProps) {
    const [values, setValues] = useState<SystemUserFormValues>(DEFAULT_VALUES);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        if (!open) return;
        setErrorMessage("");
        if (editingUser) {
            setValues({
                name: editingUser.name,
                position: editingUser.position,
                np: editingUser.np,
                role: editingUser.role,
                status: editingUser.status,
            });
        } else {
            setValues(DEFAULT_VALUES);
        }
    }, [open, editingUser]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!values.name.trim() || !values.np.trim() || !values.position.trim()) {
            setErrorMessage("Nama, Jabatan, dan NP wajib diisi.");
            return;
        }

        onSave(
            {
                name: values.name.trim(),
                position: values.position.trim(),
                np: values.np.trim().toUpperCase(),
                role: values.role,
                status: values.status,
            },
            editingUser?.id
        );
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[460px] rounded-lg border-slate-200">
                <DialogHeader>
                    <DialogTitle className="text-base font-semibold text-slate-900">
                        {editingUser ? "Ubah Pengguna Sistem" : "Tambah Pengguna"}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Lengkapi data pengguna, jabatan, dan peran akses sistem.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                    <div className="space-y-1">
                        <Label htmlFor="usr-name" className="text-xs text-slate-700">
                            Nama Lengkap
                        </Label>
                        <Input
                            id="usr-name"
                            value={values.name}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, name: e.target.value }))
                            }
                            placeholder="Contoh: Ade Hidayat"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="usr-position" className="text-xs text-slate-700">
                            Jabatan
                        </Label>
                        <Input
                            id="usr-position"
                            value={values.position}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, position: e.target.value }))
                            }
                            placeholder="Contoh: Senior HR Talent Specialist"
                            className="h-9 rounded-md text-sm"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="usr-np" className="text-xs text-slate-700">
                            NP (Nomor Pokok)
                        </Label>
                        <Input
                            id="usr-np"
                            value={values.np}
                            onChange={(e) =>
                                setValues((prev) => ({ ...prev, np: e.target.value }))
                            }
                            placeholder="Contoh: 7810"
                            className="h-9 rounded-md font-mono text-xs uppercase tabular-nums"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <Label className="text-xs text-slate-700">Peran (Role)</Label>
                            <Select
                                value={values.role}
                                onValueChange={(val) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        role: (val as SystemRole) ?? "Karyawan / User",
                                    }))
                                }
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                    <SelectValue placeholder="Pilih Peran" />
                                </SelectTrigger>
                                <SelectContent>
                                    {SYSTEM_ROLE_OPTIONS.map((role) => (
                                        <SelectItem key={role} value={role} className="text-xs">
                                            {role}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1">
                            <Label className="text-xs text-slate-700">Status</Label>
                            <Select
                                value={values.status}
                                onValueChange={(val) =>
                                    setValues((prev) => ({
                                        ...prev,
                                        status: (val as UserAccountStatus) ?? "Active",
                                    }))
                                }
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                    <SelectValue placeholder="Pilih Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    {USER_STATUS_OPTIONS.map((st) => (
                                        <SelectItem key={st} value={st} className="text-xs">
                                            {st}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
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