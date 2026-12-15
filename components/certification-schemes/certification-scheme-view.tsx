"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import { CertificationSchemeFormDialog } from "@/components/certification-schemes/certification-scheme-form-dialog";
import { CertificationSchemeTable } from "@/components/certification-schemes/certification-scheme-table";
import { CertificationReferenceAccordion } from "@/components/certification-schemes/certification-reference-accordion";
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
  DIRECTORATE_OPTIONS,
  INITIAL_CERTIFICATION_SCHEMES,
} from "@/data/certification-schemes";
import type {
  CertificationSchemeFormValues,
  CertificationSchemeItem,
} from "@/types/certification-scheme";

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

export function CertificationSchemeView() {
  const [items, setItems] = useState<CertificationSchemeItem[]>(
    INITIAL_CERTIFICATION_SCHEMES
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDirectorate, setSelectedDirectorate] =
    useState<string>("Semua Direktorat");
  const [currentPage, setCurrentPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] =
    useState<CertificationSchemeItem | null>(null);
  const [deletingItem, setDeletingItem] =
    useState<CertificationSchemeItem | null>(null);

  const [jumpDialogOpen, setJumpDialogOpen] = useState(false);
  const [jumpPageInput, setJumpPageInput] = useState("");
  const [jumpError, setJumpError] = useState("");

  const pageSize = 20;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesDirectorate =
        selectedDirectorate === "Semua Direktorat" ||
        item.directorate === selectedDirectorate;

      const matchesSearch =
        !q ||
        item.jobCode.toLowerCase().includes(q) ||
        item.positionName.toLowerCase().includes(q) ||
        item.competencyScheme.toLowerCase().includes(q) ||
        item.directorate.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q);

      return matchesDirectorate && matchesSearch;
    });
  }, [items, searchQuery, selectedDirectorate]);

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const visibleItems = filteredItems.slice(startIndex, startIndex + pageSize);

  const startDisplay = visibleItems.length === 0 ? 0 : startIndex + 1;
  const endDisplay = startIndex + visibleItems.length;

  const handleSaveItem = (
    values: CertificationSchemeFormValues,
    existingId?: string
  ) => {
    if (existingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === existingId ? { ...values, id: existingId } : item
        )
      );
      return;
    }

    const created: CertificationSchemeItem = {
      ...values,
      id: `cs-${Date.now()}`,
    };
    setItems((prev) => [created, ...prev]);
    setCurrentPage(1);
  };

  const handleConfirmDelete = () => {
    if (!deletingItem) return;
    setItems((prev) => prev.filter((item) => item.id !== deletingItem.id));
    setDeletingItem(null);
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
            <span className="text-slate-700 font-medium">
              Skema Sertifikasi
            </span>
          </nav>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
            Daftar Kode &amp; Skema Kompetensi Jabatan 2025
          </h1>
        </div>

        <Button
          type="button"
          onClick={() => {
            setEditingItem(null);
            setFormOpen(true);
          }}
          className="h-9 px-3.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium self-start sm:self-auto cursor-pointer"
        >
          <Plus className="size-4 mr-1" />
          <span>Tambah Jabatan</span>
        </Button>
      </div>

      {/* Collapsible Reference Notes & Sample History (Closed by Default) */}
      <CertificationReferenceAccordion />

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
                placeholder="Cari job code atau nama jabatan..."
                className="h-9 pl-9 rounded-md border-slate-200 text-sm text-slate-800 placeholder:text-slate-400"
              />
            </div>

            <Select
              value={selectedDirectorate}
              onValueChange={(val) => {
                setSelectedDirectorate(val ?? "Semua Direktorat");
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="w-full md:w-[270px] h-9 rounded-md border-slate-200 text-xs font-medium text-slate-800">
                <SelectValue placeholder="Semua Direktorat" />
              </SelectTrigger>
              <SelectContent className="rounded-md">
                <SelectItem value="Semua Direktorat" className="text-xs">
                  Semua Direktorat
                </SelectItem>
                {DIRECTORATE_OPTIONS.map((dir) => (
                  <SelectItem key={dir} value={dir} className="text-xs">
                    {dir}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Menampilkan {startDisplay}&ndash;{endDisplay} dari {totalItems}{" "}
            jabatan
          </p>
        </div>

        <CertificationSchemeTable
          items={visibleItems}
          onEdit={(item) => {
            setEditingItem(item);
            setFormOpen(true);
          }}
          onDelete={(item) => setDeletingItem(item)}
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

      {/* Add / Edit Dialog */}
      <CertificationSchemeFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        editingItem={editingItem}
        onSave={handleSaveItem}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={Boolean(deletingItem)}
        onOpenChange={(open) => {
          if (!open) setDeletingItem(null);
        }}
      >
        <DialogContent className="sm:max-w-[400px] rounded-lg border-slate-200">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-slate-900">
              Hapus Data Jabatan
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Apakah Anda yakin ingin menghapus jabatan{" "}
              <strong className="font-semibold text-slate-800">
                {deletingItem?.jobCode} &mdash; {deletingItem?.positionName}
              </strong>
              ? Tindakan ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeletingItem(null)}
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
              <Label htmlFor="cs-jump-page" className="text-xs text-slate-700">
                Nomor Halaman
              </Label>
              <Input
                id="cs-jump-page"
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