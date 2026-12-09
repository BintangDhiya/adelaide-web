"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export interface EmployeeDirectoryItem {
    id: string;
    name: string;
    np: string;
    position: string;
    unit: string;
    rankGrade: string;
    category: string;
}

interface EmployeeDirectoryViewProps {
    screenLabel: string;
    roleBadge?: string;
    roleBadgeClassName?: string;
    totalDirectoryCount?: number;
}

const CATEGORY_OPTIONS = [
    "Semua Kategori Jabatan",
    "Kepala Divisi",
    "Kepala Departemen",
    "Kepala Unit (Kaunit)",
    "Kepala Seksi (Kasek)",
    "Ahli Muda",
    "Ahli Pertama",
    "Staff",
] as const;

const SAMPLE_EMPLOYEES: EmployeeDirectoryItem[] = [
    {
        id: "1",
        name: "TEDI HERMAWAN",
        np: "6763",
        position: "Fungsional Khusus Muda (Direktorat Utama",
        unit: "Direktorat Utama",
        rankGrade: "Asisten Manager (15)",
        category: "Staff",
    },
    {
        id: "2",
        name: "TEGUH ARIEF INDRATMOKO",
        np: "D020",
        position: "Direktur Utama",
        unit: "Direktorat Utama",
        rankGrade: "Direksi",
        category: "Staff",
    },
    {
        id: "3",
        name: "HALIM SULASMONO",
        np: "B866",
        position: "Principal Subject Matter Expert",
        unit: "Direktorat Utama",
        rankGrade: "TPBW",
        category: "Staff",
    },
    {
        id: "4",
        name: "INDRA SETIADJID",
        np: "B924",
        position: "Principal Subject Matter Expert",
        unit: "Direktorat Utama",
        rankGrade: "TPBW",
        category: "Staff",
    },
    {
        id: "5",
        name: "DEVI SYAFRIYENI",
        np: "6478",
        position: "Kepala Satuan Pengawasan Intern",
        unit: "Satuan Pengawasan Intern",
        rankGrade: "VP 2 (19)",
        category: "Kepala Divisi",
    },
    {
        id: "6",
        name: "ECKY PRIANGGODO",
        np: "J963",
        position: "PKWT",
        unit: "Satuan Pengawasan Intern",
        rankGrade: "PKWT",
        category: "Staff",
    },
    {
        id: "7",
        name: "DESLINA PINEM",
        np: "7243",
        position: "Karo Audit Keuangan dan Fraud",
        unit: "Biro Audit Keuangan dan Fraud",
        rankGrade: "Senior Manager (17)",
        category: "Kepala Departemen",
    },
    {
        id: "8",
        name: "HANI SABRINA",
        np: "7545",
        position: "Auditor Muda",
        unit: "Biro Audit Keuangan dan Fraud",
        rankGrade: "Sub-manager (14)",
        category: "Staff",
    },
    {
        id: "9",
        name: "RIZKI TAMAYANTI",
        np: "7546",
        position: "Auditor Muda",
        unit: "Biro Audit Keuangan dan Fraud",
        rankGrade: "Sub-manager (14)",
        category: "Ahli Muda",
    },
    {
        id: "10",
        name: "VERYAL ANA FITRI",
        np: "7547",
        position: "Auditor Pertama",
        unit: "Biro Audit Keuangan dan Fraud",
        rankGrade: "Supervisor (13)",
        category: "Ahli Pertama",
    },
    {
        id: "11",
        name: "ANGGI REBECCA SIMANJUNTAK",
        np: "P572",
        position: "PKWT",
        unit: "Biro Audit Keuangan dan Fraud",
        rankGrade: "PKWT",
        category: "Staff",
    },
    {
        id: "12",
        name: "SURATNO",
        np: "6727",
        position: "Auditor Pertama",
        unit: "Biro Audit OpersI dan TI",
        rankGrade: "Supervisor (13)",
        category: "Staff",
    },
    {
        id: "13",
        name: "DEDI KURNIAWAN",
        np: "7535",
        position: "Auditor Muda",
        unit: "Biro Audit OpersI dan TI",
        rankGrade: "Sub-manager (14)",
        category: "Ahli Muda",
    },
    {
        id: "14",
        name: "MONA JUWITA",
        np: "7551",
        position: "Karo Audit Operasional & Tek Informasi",
        unit: "Biro Audit OpersI dan TI",
        rankGrade: "Senior Manager (17)",
        category: "Staff",
    },
    {
        id: "15",
        name: "ADI PURNOMO",
        np: "7587",
        position: "Auditor Pertama",
        unit: "Biro Audit OpersI dan TI",
        rankGrade: "Supervisor (13)",
        category: "Ahli Pertama",
    },
    {
        id: "16",
        name: "NOVIANTI MEGA PRASTANTI",
        np: "7729",
        position: "Auditor Pertama",
        unit: "Biro Audit OpersI dan TI",
        rankGrade: "Supervisor (13)",
        category: "Staff",
    },
    {
        id: "17",
        name: "IKBAL RAHMAT TAUPIK",
        np: "P588",
        position: "PKWT",
        unit: "Biro Audit OpersI dan TI",
        rankGrade: "PKWT",
        category: "Staff",
    },
    {
        id: "18",
        name: "HERY INDRIYANTO",
        np: "6261",
        position: "Staff Perencanaan & Pengelolaan Audit 4",
        unit: "Biro Perencanaan Audit",
        rankGrade: "Asisten Spv (12)",
        category: "Ahli Pertama",
    },
    {
        id: "19",
        name: "DEWI WAHYUNINGSIH",
        np: "6486",
        position: "Koord Perencanaan dan Pengelolaan Audit",
        unit: "Biro Perencanaan Audit",
        rankGrade: "Sub-manager (14)",
        category: "Ahli Muda",
    },
    {
        id: "20",
        name: "FAHMI FADILAH HASAN",
        np: "6718",
        position: "Penanggungjwb Dukungan &Anali Data Audit",
        unit: "Biro Perencanaan Audit",
        rankGrade: "Supervisor (13)",
        category: "Ahli Pertama",
    },
    {
        id: "21",
        name: "RIAN SAPUTRA",
        np: "08812",
        position: "Teknisi Mekanikal",
        unit: "Unit Mesin A",
        rankGrade: "Grade 7",
        category: "Staff",
    },
];

type PageToken = number | "ellipsis";

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "PG";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getCategoryBadgeClass(category: string): string {
    switch (category) {
        case "Kepala Divisi":
            return "bg-purple-50 text-purple-600";
        case "Kepala Departemen":
            return "bg-blue-50 text-blue-600";
        case "Kepala Unit (Kaunit)":
        case "Kepala Seksi (Kasek)":
            return "bg-indigo-50 text-indigo-600";
        case "Ahli Muda":
        case "Ahli Pertama":
            return "bg-sky-50 text-sky-600";
        default:
            return "bg-slate-100 text-slate-600";
    }
}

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
                                          screenLabel,
                                          roleBadge,
                                          roleBadgeClassName = "bg-blue-50 text-blue-600",
                                          totalDirectoryCount = 3069,
                                      }: EmployeeDirectoryViewProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string>(
        "Semua Kategori Jabatan"
    );
    const [currentPage, setCurrentPage] = useState(1);

    // State untuk Dialog "Lompat ke Halaman" saat klik ellipsis
    const [jumpDialogOpen, setJumpDialogOpen] = useState(false);
    const [jumpPageInput, setJumpPageInput] = useState("");
    const [jumpError, setJumpError] = useState("");

    const pageSize = 20;

    const filteredEmployees = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return SAMPLE_EMPLOYEES.filter((emp) => {
            const matchesCategory =
                !selectedCategory ||
                selectedCategory === "Semua Kategori Jabatan" ||
                emp.category === selectedCategory;

            const matchesQuery =
                !q ||
                emp.name.toLowerCase().includes(q) ||
                emp.np.toLowerCase().includes(q) ||
                emp.position.toLowerCase().includes(q) ||
                emp.unit.toLowerCase().includes(q);

            return matchesCategory && matchesQuery;
        });
    }, [searchQuery, selectedCategory]);

    const isFiltering =
        searchQuery.trim().length > 0 ||
        (selectedCategory !== null &&
            selectedCategory !== "Semua Kategori Jabatan");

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

        // Jika sedang simulasi totalDirectoryCount (mis. 3069) dan halaman melebihi data dummy,
        // ulangi sampel agar halaman 3, 153, 154 tetap menampilkan baris simulasi
        const remaining = Math.max(0, effectiveTotal - startIndex);
        const countOnPage = Math.min(pageSize, remaining);

        return Array.from({ length: countOnPage }, (_, offset) => {
            const globalIdx = startIndex + offset;
            const base = SAMPLE_EMPLOYEES[globalIdx % SAMPLE_EMPLOYEES.length];
            return {
                ...base,
                id: `${base.id}-p${safePage}-r${offset}`,
            };
        });
    }, [filteredEmployees, isFiltering, startIndex, pageSize, effectiveTotal, safePage]);

    const startDisplay = visibleRows.length === 0 ? 0 : startIndex + 1;
    const endDisplay = startIndex + visibleRows.length;

    const handleSearchChange = (value: string) => {
        setSearchQuery(value);
        setCurrentPage(1);
    };

    const handleCategoryChange = (value: string | null) => {
        setSelectedCategory(value ?? "Semua Kategori Jabatan");
        setCurrentPage(1);
    };

    const openJumpDialog = () => {
        setJumpPageInput(String(safePage));
        setJumpError("");
        setJumpDialogOpen(true);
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
        <div className="max-w-[1400px] mx-auto space-y-6">
            {/* Screen Header */}
            <div>
                <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    {screenLabel}
                </p>
                <div className="flex items-center gap-3 mt-1">
                    <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                        Direktori Karyawan
                    </h1>
                    {roleBadge && <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${roleBadgeClassName}`}
                    >
                    {roleBadge}
                  </span>}
                </div>
            </div>

            {/* Main Container */}
            <div className="bg-white/75 border border-slate-200/80 rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs">
                {/* Top Banner */}
                {/*<div className="bg-gradient-to-r from-[#F4F5FE] to-[#F7F6FF] border border-indigo-100/80 rounded-2xl px-6 py-4">*/}
                {/*    <span className="text-xs font-medium text-slate-500">*/}
                {/*    Direktori Karyawan*/}
                {/*    </span>*/}
                {/*    <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">*/}
                {/*        Seluruh Pegawai Perum Peruri*/}
                {/*    </h2>*/}
                {/*</div>*/}

                {/* Search & Category Filter */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                    <div className="relative flex-1">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <Input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            placeholder="Cari nama, NP, jabatan, atau unit kerja..."
                            className="h-11 pl-10 rounded-xl bg-white border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:ring-indigo-500"
                        />
                    </div>

                    <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                        <SelectTrigger className="w-full md:w-[240px] h-11 rounded-xl bg-white border-slate-200 text-xs font-bold text-slate-800 px-3.5">
                            <SelectValue placeholder="Semua Kategori Jabatan" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-slate-200">
                            {CATEGORY_OPTIONS.map((category) => (
                                <SelectItem
                                    key={category}
                                    value={category}
                                    className="text-xs font-semibold py-2.5 cursor-pointer"
                                >
                                    {category}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Summary Counter */}
                <p className="text-xs text-slate-400">
                    Menampilkan {startDisplay}–{endDisplay} dari{" "}
                    {isFiltering ? filteredEmployees.length : totalDirectoryCount} pegawai
                    (total direktori: {totalDirectoryCount})
                </p>

                {/* Directory Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
                    <table className="w-full text-left border-collapse min-w-[820px]">
                        <thead>
                        <tr className="bg-[#F5F4FD] border-b border-slate-200/70">
                            <th className="py-3.5 px-4 text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                                NAMA
                            </th>
                            <th className="py-3.5 px-4 text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                                NP
                            </th>
                            <th className="py-3.5 px-4 text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                                JABATAN
                            </th>
                            <th className="py-3.5 px-4 text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                                UNIT KERJA
                            </th>
                            <th className="py-3.5 px-4 text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                                PANGKAT & GRADE
                            </th>
                            <th className="py-3.5 px-4 text-[11px] font-bold tracking-wider text-slate-600 uppercase text-right">
                                KATEGORI
                            </th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                        {visibleRows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="py-10 px-4 text-center text-xs text-slate-400"
                                >
                                    Tidak ada data pegawai yang sesuai dengan filter.
                                </td>
                            </tr>
                        ) : (
                            visibleRows.map((emp, idx) => (
                                <tr
                                    key={emp.id}
                                    className={`transition-colors hover:bg-indigo-50/30 ${
                                        idx % 2 === 1 ? "bg-[#FAFBFD]" : "bg-white"
                                    }`}
                                >
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-7 h-7 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                                                {getInitials(emp.name)}
                                            </div>
                                            <span className="text-xs font-bold text-slate-900 uppercase leading-snug">
                          {emp.name}
                        </span>
                                        </div>
                                    </td>
                                    <td className="py-3.5 px-4 text-xs font-medium text-slate-600 whitespace-nowrap">
                                        {emp.np}
                                    </td>
                                    <td className="py-3.5 px-4 text-xs text-slate-700 leading-snug max-w-[230px]">
                                        {emp.position}
                                    </td>
                                    <td className="py-3.5 px-4 text-xs text-slate-700 leading-snug max-w-[200px]">
                                        {emp.unit}
                                    </td>
                                    <td className="py-3.5 px-4 text-xs text-slate-700 leading-snug max-w-[165px]">
                                        {emp.rankGrade}
                                    </td>
                                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <span
                          className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-md ${getCategoryBadgeClass(
                              emp.category
                          )}`}
                      >
                        {emp.category}
                      </span>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Bar */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                    <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-45 disabled:pointer-events-none inline-flex items-center gap-1 cursor-pointer"
                    >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Sebelumnya</span>
                    </button>

                    {paginationTokens.map((token, index) => {
                        if (token === "ellipsis") {
                            return (
                                <button
                                    key={`ellipsis-${index}`}
                                    type="button"
                                    onClick={openJumpDialog}
                                    title="Lompat ke nomor halaman"
                                    className="w-9 h-9 rounded-lg border border-transparent hover:border-indigo-200 hover:bg-indigo-50/70 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
                                >
                                    …
                                </button>
                            );
                        }

                        const isActive = token === safePage;
                        return (
                            <button
                                key={token}
                                type="button"
                                onClick={() => setCurrentPage(token)}
                                className={`w-9 h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                                    isActive
                                        ? "bg-blue-600 text-white shadow-2xs"
                                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                }`}
                            >
                                {token}
                            </button>
                        );
                    })}

                    <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:pointer-events-none inline-flex items-center gap-1 cursor-pointer"
                    >
                        <span>Berikutnya</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Modal Dialog Lompat ke Nomor Halaman */}
            <Dialog open={jumpDialogOpen} onOpenChange={setJumpDialogOpen}>
                <DialogContent className="sm:max-w-[380px] rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-base font-bold text-slate-900">
                            Lompat ke Halaman
                        </DialogTitle>
                        <DialogDescription className="text-xs text-slate-500">
                            Masukkan nomor halaman (1 – {totalPages}) untuk langsung
                            menuju halaman direktori.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleJumpSubmit} className="space-y-4 pt-1">
                        <div className="space-y-2">
                            <Label
                                htmlFor="jump-page-number"
                                className="text-xs font-semibold text-slate-700"
                            >
                                Nomor Halaman
                            </Label>
                            <Input
                                id="jump-page-number"
                                type="number"
                                min={1}
                                max={totalPages}
                                value={jumpPageInput}
                                onChange={(e) => {
                                    setJumpPageInput(e.target.value);
                                    if (jumpError) setJumpError("");
                                }}
                                placeholder={`Contoh: 3 (maks. ${totalPages})`}
                                className="h-10 rounded-xl"
                                autoFocus
                            />
                            {jumpError && (
                                <p className="text-xs font-medium text-rose-600">{jumpError}</p>
                            )}
                        </div>

                        <DialogFooter className="gap-2 sm:gap-0">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setJumpDialogOpen(false)}
                                className="rounded-xl text-xs cursor-pointer"
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                className="rounded-xl bg-adelaide-gradient text-white text-xs font-semibold cursor-pointer"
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