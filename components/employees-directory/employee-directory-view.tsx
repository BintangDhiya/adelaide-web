"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { EmployeeTable } from "@/components/employees-directory/employee-table";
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
    EMPLOYEE_CATEGORY_OPTIONS,
    INITIAL_EMPLOYEES,
} from "@/data/employees";

interface EmployeeDirectoryViewProps {
    breadcrumbSection: string;
    totalDirectoryCount?: number;
}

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

export function EmployeeDirectoryView({
                                          breadcrumbSection,
                                          totalDirectoryCount = 3069,
                                      }: EmployeeDirectoryViewProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string>(
        "Semua Kategori Jabatan"
    );
    const [currentPage, setCurrentPage] = useState(1);

    const [jumpDialogOpen, setJumpDialogOpen] = useState(false);
    const [jumpPageInput, setJumpPageInput] = useState("");
    const [jumpError, setJumpError] = useState("");

    const pageSize = 20;

    const filteredEmployees = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return INITIAL_EMPLOYEES.filter((emp) => {
            const matchesCategory =
                selectedCategory === "Semua Kategori Jabatan" ||
                emp.category === selectedCategory;

            const matchesQuery =
                !q ||
                emp.name.toLowerCase().includes(q) ||
                emp.np.toLowerCase().includes(q) ||
                emp.position.toLowerCase().includes(q) ||
                emp.unit.toLowerCase().includes(q) ||
                emp.rankGrade.toLowerCase().includes(q);

            return matchesCategory && matchesQuery;
        });
    }, [searchQuery, selectedCategory]);

    const isFiltering =
        searchQuery.trim().length > 0 ||
        selectedCategory !== "Semua Kategori Jabatan";

    const effectiveTotal = isFiltering
        ? filteredEmployees.length
        : Math.max(totalDirectoryCount, filteredEmployees.length);

    const totalPages = Math.max(1, Math.ceil(effectiveTotal / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * pageSize;

    const visibleRows = useMemo(() => {
        if (filteredEmployees.length === 0) return [];
        if (isFiltering) {
            return filteredEmployees.slice(startIndex, startIndex + pageSize);
        }

        const remaining = Math.max(0, effectiveTotal - startIndex);
        const countOnPage = Math.min(pageSize, remaining);

        return Array.from({ length: countOnPage }, (_, offset) => {
            const globalIdx = startIndex + offset;
            const base = INITIAL_EMPLOYEES[globalIdx % INITIAL_EMPLOYEES.length];
            return {
                ...base,
                id: `${base.id}-p${safePage}-r${offset}`,
            };
        });
    }, [
        filteredEmployees,
        isFiltering,
        startIndex,
        pageSize,
        effectiveTotal,
        safePage,
    ]);

    const startDisplay = visibleRows.length === 0 ? 0 : startIndex + 1;
    const endDisplay = startIndex + visibleRows.length;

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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="text-xs text-slate-500 flex items-center gap-1.5"
                    >
                        <span>{breadcrumbSection}</span>
                        <span>/</span>
                        <span className="text-slate-700 font-medium">
              Direktori Karyawan
            </span>
                    </nav>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                        Direktori Karyawan
                    </h1>
                </div>
            </div>

            {/* Unified Toolbar + Table Container */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="p-3 border-b border-slate-200 space-y-2.5">
                    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
                        <div className="relative flex-1">
                            <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <Input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setCurrentPage(1);
                                }}
                                placeholder="Cari nama, NP, jabatan, atau unit kerja..."
                                className="h-9 pl-9 rounded-md border-slate-200 text-sm text-slate-800 placeholder:text-slate-400"
                            />
                        </div>

                        <Select
                            value={selectedCategory}
                            onValueChange={(val) => {
                                setSelectedCategory(val ?? "Semua Kategori Jabatan");
                                setCurrentPage(1);
                            }}
                        >
                            <SelectTrigger className="w-full md:w-[230px] h-9 rounded-md border-slate-200 text-xs font-medium text-slate-800">
                                <SelectValue placeholder="Semua Kategori Jabatan" />
                            </SelectTrigger>
                            <SelectContent className="rounded-md">
                                {EMPLOYEE_CATEGORY_OPTIONS.map((category) => (
                                    <SelectItem
                                        key={category}
                                        value={category}
                                        className="text-xs"
                                    >
                                        {category}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <p className="text-xs text-slate-500 tabular-nums">
                        Menampilkan {startDisplay}&ndash;{endDisplay} dari{" "}
                        {isFiltering ? filteredEmployees.length : totalDirectoryCount} pegawai
                        (total direktori: {totalDirectoryCount})
                    </p>
                </div>

                <EmployeeTable items={visibleRows} />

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

                        {paginationTokens.map((token, index) => {
                            if (token === "ellipsis") {
                                return (
                                    <Button
                                        key={`ellipsis-${index}`}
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
                            <Label htmlFor="emp-jump-page" className="text-xs text-slate-700">
                                Nomor Halaman
                            </Label>
                            <Input
                                id="emp-jump-page"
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