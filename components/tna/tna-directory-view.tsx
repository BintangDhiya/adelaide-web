"use client";

import { useMemo, useState } from "react";
import {
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Plus,
    RefreshCw,
    Search,
} from "lucide-react";
import { TnaProgramFormDialog } from "@/components/tna/tna-program-form-dialog";
import { TnaTable } from "@/components/tna/tna-table";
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
    INITIAL_TNA_PROGRAMS,
    TNA_MATRIX_OPTIONS,
    TNA_TYPE_OPTIONS,
} from "@/data/tna";
import type { TnaProgramItem } from "@/types/tna";

type PageToken = number | "ellipsis";

function buildPaginationTokens(
    currentPage: number,
    totalPages: number
): PageToken[] {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = new Set<number>([
        1,
        2,
        currentPage - 1,
        currentPage,
        currentPage + 1,
        totalPages - 1,
        totalPages,
    ]);

    const sorted = Array.from(pages)
        .filter((p) => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);

    const tokens: PageToken[] = [];
    for (let i = 0; i < sorted.length; i++) {
        const curr = sorted[i];
        const prev = sorted[i - 1];
        if (prev !== undefined && curr - prev > 1) {
            tokens.push("ellipsis");
        }
        tokens.push(curr);
    }

    return tokens;
}

export function TnaDirectoryView() {
    const [programs, setPrograms] =
        useState<TnaProgramItem[]>(INITIAL_TNA_PROGRAMS);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedMatrix, setSelectedMatrix] = useState<string>(
        "Semua Matriks Pelatihan"
    );
    const [selectedType, setSelectedType] = useState<string>("Semua Jenis");
    const [currentPage, setCurrentPage] = useState(1);

    // Sync dialog state
    const [isSyncing, setIsSyncing] = useState(false);
    const [syncDialogOpen, setSyncDialogOpen] = useState(false);

    // Add / Edit dialog state
    const [formOpen, setFormOpen] = useState(false);
    const [editingProgram, setEditingProgram] = useState<TnaProgramItem | null>(
        null
    );

    // Delete dialog state
    const [deletingProgram, setDeletingProgram] = useState<TnaProgramItem | null>(
        null
    );

    // Jump-to-page dialog state
    const [jumpDialogOpen, setJumpDialogOpen] = useState(false);
    const [jumpPageInput, setJumpPageInput] = useState("");
    const [jumpError, setJumpError] = useState("");

    const pageSize = 20;

    const filteredPrograms = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return programs.filter((item) => {
            const matchesMatrix =
                selectedMatrix === "Semua Matriks Pelatihan" ||
                item.matrix === selectedMatrix;

            const matchesType =
                selectedType === "Semua Jenis" || item.type === selectedType;

            const matchesSearch =
                !q ||
                item.code.toLowerCase().includes(q) ||
                item.name.toLowerCase().includes(q) ||
                item.pic.toLowerCase().includes(q) ||
                item.matrix.toLowerCase().includes(q) ||
                item.notes.toLowerCase().includes(q);

            return matchesMatrix && matchesType && matchesSearch;
        });
    }, [programs, searchQuery, selectedMatrix, selectedType]);

    const totalItems = filteredPrograms.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * pageSize;
    const visibleItems = filteredPrograms.slice(startIndex, startIndex + pageSize);

    const startDisplay = visibleItems.length === 0 ? 0 : startIndex + 1;
    const endDisplay = startIndex + visibleItems.length;

    const handleResync = () => {
        setIsSyncing(true);
        window.setTimeout(() => {
            setIsSyncing(false);
            setSyncDialogOpen(true);
        }, 300);
    };

    const handleSaveProgram = (
        payload: Omit<TnaProgramItem, "id">,
        existingId?: string
    ) => {
        if (existingId) {
            setPrograms((prev) =>
                prev.map((item) =>
                    item.id === existingId ? { ...payload, id: existingId } : item
                )
            );
            return;
        }

        const created: TnaProgramItem = {
            ...payload,
            id: `tna-${Date.now()}`,
        };
        setPrograms((prev) => [created, ...prev]);
        setCurrentPage(1);
    };

    const handleConfirmDelete = () => {
        if (!deletingProgram) return;
        setPrograms((prev) => prev.filter((item) => item.id !== deletingProgram.id));
        setDeletingProgram(null);
    };

    const handleJumpSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const parsed = Number.parseInt(jumpPageInput.trim(), 10);
        if (Number.isNaN(parsed) || parsed < 1 || parsed > totalPages) {
            setJumpError(`Masukkan nomor halaman antara 1 sampai ${totalPages}.`);
            return;
        }
        setCurrentPage(parsed);
        setJumpDialogOpen(false);
        setJumpError("");
    };

    const paginationTokens = useMemo(
        () => buildPaginationTokens(safePage, totalPages),
        [safePage, totalPages]
    );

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
                        <span className="text-slate-700 font-medium">TNA</span>
                    </nav>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                        Training Need Analysis
                    </h1>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleResync}
                        disabled={isSyncing}
                        className="h-9 px-3 rounded-md border-slate-200 bg-white text-slate-700 text-xs font-medium cursor-pointer"
                    >
                        <RefreshCw
                            className={`size-3.5 mr-1.5 ${isSyncing ? "animate-spin" : ""}`}
                        />
                        <span>{isSyncing ? "Menyinkronkan..." : "Sinkron Ulang"}</span>
                    </Button>

                    <Button
                        type="button"
                        onClick={() => {
                            setEditingProgram(null);
                            setFormOpen(true);
                        }}
                        className="h-9 px-3.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
                    >
                        <Plus className="size-4 mr-1" />
                        <span>Tambah Program</span>
                    </Button>
                </div>
            </div>

            {/* Unified Toolbar + Table Container */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="p-3 border-b border-slate-200 space-y-2.5">
                    <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
                        <div className="relative flex-1">
                            <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <Input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setCurrentPage(1);
                                }}
                                placeholder="Cari kode atau nama program..."
                                className="h-9 pl-9 rounded-md border-slate-200 text-sm text-slate-800 placeholder:text-slate-400"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                            <Select
                                value={selectedMatrix}
                                onValueChange={(val) => {
                                    setSelectedMatrix(val ?? "Semua Matriks Pelatihan");
                                    setCurrentPage(1);
                                }}
                            >
                                <SelectTrigger className="w-full sm:w-[240px] h-9 rounded-md border-slate-200 text-xs font-medium text-slate-800">
                                    <SelectValue placeholder="Semua Matriks Pelatihan" />
                                </SelectTrigger>
                                <SelectContent className="rounded-md">
                                    <SelectItem
                                        value="Semua Matriks Pelatihan"
                                        className="text-xs"
                                    >
                                        Semua Matriks Pelatihan
                                    </SelectItem>
                                    {TNA_MATRIX_OPTIONS.map((matrix) => (
                                        <SelectItem
                                            key={matrix}
                                            value={matrix}
                                            className="text-xs"
                                        >
                                            {matrix}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={selectedType}
                                onValueChange={(val) => {
                                    setSelectedType(val ?? "Semua Jenis");
                                    setCurrentPage(1);
                                }}
                            >
                                <SelectTrigger className="w-full sm:w-[165px] h-9 rounded-md border-slate-200 text-xs font-medium text-slate-800">
                                    <SelectValue placeholder="Semua Jenis" />
                                </SelectTrigger>
                                <SelectContent className="rounded-md">
                                    <SelectItem value="Semua Jenis" className="text-xs">
                                        Semua Jenis
                                    </SelectItem>
                                    {TNA_TYPE_OPTIONS.map((type) => (
                                        <SelectItem key={type} value={type} className="text-xs">
                                            {type}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <p className="text-xs text-slate-500 tabular-nums">
                        Menampilkan {startDisplay}&ndash;{endDisplay} dari {totalItems}{" "}
                        program pelatihan
                    </p>
                </div>

                <TnaTable
                    items={visibleItems}
                    onEdit={(item) => {
                        setEditingProgram(item);
                        setFormOpen(true);
                    }}
                    onDelete={(item) => setDeletingProgram(item)}
                />

                {/* Pagination Footer */}
                <div className="px-3 py-2.5 border-t border-slate-200 bg-slate-50/50 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-slate-500 tabular-nums">
            Halaman {safePage} dari {totalPages}
          </span>

                    <div className="flex flex-wrap items-center gap-1">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={safePage <= 1}
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            className="h-8 px-2.5 rounded-md text-xs text-slate-700 cursor-pointer"
                        >
                            <ChevronLeft className="size-3.5 mr-1" />
                            <span>Sebelumnya</span>
                        </Button>

                        {paginationTokens.map((token, idx) => {
                            if (token === "ellipsis") {
                                return (
                                    <Button
                                        key={`ellipsis-${idx}`}
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        onClick={() => {
                                            setJumpPageInput(String(safePage));
                                            setJumpError("");
                                            setJumpDialogOpen(true);
                                        }}
                                        title="Lompat ke nomor halaman"
                                        className="rounded-md text-xs text-slate-500 cursor-pointer"
                                    >
                                        &hellip;
                                    </Button>
                                );
                            }

                            const isActive = token === safePage;
                            return (
                                <Button
                                    key={token}
                                    type="button"
                                    variant={isActive ? "default" : "outline"}
                                    size="icon-sm"
                                    onClick={() => setCurrentPage(token)}
                                    className={`rounded-md text-xs tabular-nums cursor-pointer ${
                                        isActive
                                            ? "bg-slate-900 hover:bg-slate-800 text-white"
                                            : "text-slate-700"
                                    }`}
                                >
                                    {token}
                                </Button>
                            );
                        })}

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={safePage >= totalPages}
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            className="h-8 px-2.5 rounded-md text-xs text-slate-700 cursor-pointer"
                        >
                            <span>Berikutnya</span>
                            <ChevronRight className="size-3.5 ml-1" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Add / Edit Modal */}
            <TnaProgramFormDialog
                open={formOpen}
                onOpenChange={setFormOpen}
                editingProgram={editingProgram}
                onSave={handleSaveProgram}
            />

            {/* Resync Completion Dialog */}
            <Dialog open={syncDialogOpen} onOpenChange={setSyncDialogOpen}>
                <DialogContent className="sm:max-w-[380px] rounded-lg border-slate-200 text-center">
                    <DialogHeader className="items-center text-center">
                        <div className="size-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-1">
                            <CheckCircle2 className="size-5" />
                        </div>
                        <DialogTitle className="text-base font-semibold text-slate-900">
                            Sinkronisasi selesai
                        </DialogTitle>
                        <DialogDescription className="text-xs text-slate-500">
                            Seluruh data pada halaman ini sudah menggunakan versi terbaru.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="sm:justify-center pt-2">
                        <Button
                            type="button"
                            onClick={() => setSyncDialogOpen(false)}
                            className="h-9 px-6 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
                        >
                            Oke
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Modal */}
            <Dialog
                open={Boolean(deletingProgram)}
                onOpenChange={(open) => {
                    if (!open) setDeletingProgram(null);
                }}
            >
                <DialogContent className="sm:max-w-[400px] rounded-lg border-slate-200">
                    <DialogHeader>
                        <DialogTitle className="text-base font-semibold text-slate-900">
                            Hapus Program TNA
                        </DialogTitle>
                        <DialogDescription className="text-xs text-slate-500">
                            Apakah Anda yakin ingin menghapus program{" "}
                            <strong className="font-semibold text-slate-800">
                                {deletingProgram?.code} &mdash; {deletingProgram?.name}
                            </strong>
                            ? Tindakan ini tidak dapat dibatalkan.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeletingProgram(null)}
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

            {/* Jump to Page Dialog */}
            <Dialog open={jumpDialogOpen} onOpenChange={setJumpDialogOpen}>
                <DialogContent className="sm:max-w-[360px] rounded-lg border-slate-200">
                    <DialogHeader>
                        <DialogTitle className="text-base font-semibold text-slate-900">
                            Lompat ke Halaman
                        </DialogTitle>
                        <DialogDescription className="text-xs text-slate-500">
                            Masukkan nomor halaman (1 &ndash; {totalPages}).
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleJumpSubmit} className="space-y-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="tna-jump-page" className="text-xs text-slate-700">
                                Nomor Halaman
                            </Label>
                            <Input
                                id="tna-jump-page"
                                type="number"
                                min={1}
                                max={totalPages}
                                value={jumpPageInput}
                                onChange={(e) => {
                                    setJumpPageInput(e.target.value);
                                    if (jumpError) setJumpError("");
                                }}
                                className="h-9 rounded-md tabular-nums"
                                autoFocus
                            />
                            {jumpError && (
                                <p className="text-xs font-medium text-destructive">
                                    {jumpError}
                                </p>
                            )}
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setJumpDialogOpen(false)}
                                className="rounded-md text-xs cursor-pointer"
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                className="rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs cursor-pointer"
                            >
                                Buka Halaman
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}