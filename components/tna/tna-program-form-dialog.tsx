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
import { TNA_MATRIX_OPTIONS, TNA_TYPE_OPTIONS } from "@/data/tna";
import type {
    TnaDeliveryMode,
    TnaProgramFormValues,
    TnaProgramItem,
    TnaProgramType,
} from "@/types/tna";

interface TnaProgramFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingProgram: TnaProgramItem | null;
    onSave: (program: Omit<TnaProgramItem, "id">, existingId?: string) => void;
}

const DEFAULT_FORM: TnaProgramFormValues = {
    code: "",
    name: "",
    matrix: TNA_MATRIX_OPTIONS[0],
    type: "Non Sertifikasi",
    month: "",
    mode: "—",
    pic: "",
    plannedParticipants: "",
    notes: "",
    hps: "",
    totalCost: "",
};

function parseNullableNumber(raw: string): number | null {
    const cleaned = raw.replace(/[^\d.-]/g, "").trim();
    if (!cleaned) return null;
    const num = Number(cleaned);
    return Number.isNaN(num) ? null : num;
}

export function TnaProgramFormDialog({
                                         open,
                                         onOpenChange,
                                         editingProgram,
                                         onSave,
                                     }: TnaProgramFormDialogProps) {
    const [form, setForm] = useState<TnaProgramFormValues>(DEFAULT_FORM);
    const [manualTotalOverride, setManualTotalOverride] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        if (!open) return;
        setErrorMessage("");
        setManualTotalOverride(false);

        if (editingProgram) {
            setForm({
                code: editingProgram.code,
                name: editingProgram.name,
                matrix: editingProgram.matrix,
                type: editingProgram.type,
                month: editingProgram.month === "—" ? "" : editingProgram.month,
                mode: editingProgram.mode,
                pic: editingProgram.pic === "—" ? "" : editingProgram.pic,
                plannedParticipants:
                    editingProgram.plannedParticipants !== null
                        ? String(editingProgram.plannedParticipants)
                        : "",
                notes: editingProgram.notes === "—" ? "" : editingProgram.notes,
                hps: editingProgram.hps !== null ? String(editingProgram.hps) : "",
                totalCost:
                    editingProgram.totalCost !== null
                        ? String(editingProgram.totalCost)
                        : "",
            });
        } else {
            setForm(DEFAULT_FORM);
        }
    }, [open, editingProgram]);

    const recalculateTotal = (participantsRaw: string, hpsRaw: string) => {
        if (manualTotalOverride) return;
        const p = parseNullableNumber(participantsRaw);
        const h = parseNullableNumber(hpsRaw);
        if (p !== null && h !== null) {
            setForm((prev) => ({ ...prev, totalCost: String(p * h) }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.code.trim() || !form.name.trim()) {
            setErrorMessage("Kode dan Nama Program wajib diisi.");
            return;
        }

        onSave(
            {
                code: form.code.trim().toUpperCase(),
                name: form.name.trim(),
                matrix: form.matrix || TNA_MATRIX_OPTIONS[0],
                type: form.type,
                month: form.month.trim() || "—",
                mode: form.mode,
                pic: form.pic.trim() || "—",
                plannedParticipants: parseNullableNumber(form.plannedParticipants),
                notes: form.notes.trim() || "—",
                hps: parseNullableNumber(form.hps),
                totalCost: parseNullableNumber(form.totalCost),
            },
            editingProgram?.id
        );
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto rounded-lg border-slate-200">
                <DialogHeader>
                    <DialogTitle className="text-base font-semibold text-slate-900">
                        {editingProgram ? "Ubah Program TNA" : "Tambah Program"}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Lengkapi data di bawah ini, lalu klik Simpan Data.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                            <Label htmlFor="tna-code" className="text-xs text-slate-700">
                                Kode
                            </Label>
                            <Input
                                id="tna-code"
                                value={form.code}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, code: e.target.value }))
                                }
                                placeholder="AWT021"
                                className="h-9 rounded-md font-mono text-xs uppercase"
                            />
                        </div>

                        <div className="space-y-1 sm:col-span-2">
                            <Label htmlFor="tna-name" className="text-xs text-slate-700">
                                Nama Program
                            </Label>
                            <Input
                                id="tna-name"
                                value={form.name}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, name: e.target.value }))
                                }
                                placeholder="Masukkan nama program pelatihan/sertifikasi"
                                className="h-9 rounded-md text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <Label className="text-xs text-slate-700">Jenis</Label>
                            <Select
                                value={form.type}
                                onValueChange={(val) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        type: (val as TnaProgramType) ?? "Non Sertifikasi",
                                    }))
                                }
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                    <SelectValue placeholder="Pilih Jenis" />
                                </SelectTrigger>
                                <SelectContent>
                                    {TNA_TYPE_OPTIONS.map((t) => (
                                        <SelectItem key={t} value={t} className="text-xs">
                                            {t}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1">
                            <Label className="text-xs text-slate-700">Matriks Pelatihan</Label>
                            <Select
                                value={form.matrix}
                                onValueChange={(val) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        matrix: val ?? TNA_MATRIX_OPTIONS[0],
                                    }))
                                }
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                    <SelectValue placeholder="Pilih Matriks" />
                                </SelectTrigger>
                                <SelectContent>
                                    {TNA_MATRIX_OPTIONS.map((m) => (
                                        <SelectItem key={m} value={m} className="text-xs">
                                            {m}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                            <Label htmlFor="tna-month" className="text-xs text-slate-700">
                                Bulan
                            </Label>
                            <Input
                                id="tna-month"
                                value={form.month}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, month: e.target.value }))
                                }
                                placeholder="Maret"
                                className="h-9 rounded-md text-sm"
                            />
                        </div>

                        <div className="space-y-1">
                            <Label className="text-xs text-slate-700">Mode</Label>
                            <Select
                                value={form.mode}
                                onValueChange={(val) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        mode: (val as TnaDeliveryMode) ?? "—",
                                    }))
                                }
                            >
                                <SelectTrigger className="w-full h-9 rounded-md text-xs">
                                    <SelectValue placeholder="Pilih Mode" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Online" className="text-xs">
                                        Online
                                    </SelectItem>
                                    <SelectItem value="Offline" className="text-xs">
                                        Offline
                                    </SelectItem>
                                    <SelectItem value="—" className="text-xs">
                                        —
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="tna-pic" className="text-xs text-slate-700">
                                PIC
                            </Label>
                            <Input
                                id="tna-pic"
                                value={form.pic}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, pic: e.target.value }))
                                }
                                placeholder="Nama PIC"
                                className="h-9 rounded-md text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                            <Label
                                htmlFor="tna-participants"
                                className="text-xs text-slate-700"
                            >
                                Rencana Peserta
                            </Label>
                            <Input
                                id="tna-participants"
                                type="number"
                                min={0}
                                value={form.plannedParticipants}
                                onChange={(e) => {
                                    const nextVal = e.target.value;
                                    setForm((prev) => ({ ...prev, plannedParticipants: nextVal }));
                                    recalculateTotal(nextVal, form.hps);
                                }}
                                placeholder="20"
                                className="h-9 rounded-md text-sm tabular-nums"
                            />
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="tna-hps" className="text-xs text-slate-700">
                                HPS (Rp)
                            </Label>
                            <Input
                                id="tna-hps"
                                type="number"
                                min={0}
                                value={form.hps}
                                onChange={(e) => {
                                    const nextVal = e.target.value;
                                    setForm((prev) => ({ ...prev, hps: nextVal }));
                                    recalculateTotal(form.plannedParticipants, nextVal);
                                }}
                                placeholder="500000"
                                className="h-9 rounded-md text-sm tabular-nums"
                            />
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="tna-total" className="text-xs text-slate-700">
                                Total Biaya (Rp)
                            </Label>
                            <Input
                                id="tna-total"
                                type="number"
                                min={0}
                                value={form.totalCost}
                                onChange={(e) => {
                                    setManualTotalOverride(true);
                                    setForm((prev) => ({ ...prev, totalCost: e.target.value }));
                                }}
                                placeholder="10000000"
                                className="h-9 rounded-md text-sm tabular-nums"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="tna-notes" className="text-xs text-slate-700">
                            Catatan
                        </Label>
                        <Input
                            id="tna-notes"
                            value={form.notes}
                            onChange={(e) =>
                                setForm((prev) => ({ ...prev, notes: e.target.value }))
                            }
                            placeholder="Contoh: 12/03/2026 - 12/03/2026, sudah terlaksana"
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