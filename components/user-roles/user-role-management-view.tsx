"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { RoleSummaryAccordion } from "@/components/user-roles/role-summary-accordion";
import { SystemUserFormDialog } from "@/components/user-roles/system-user-form-dialog";
import { SystemUserTable } from "@/components/user-roles/system-user-table";
import { Badge } from "@/components/ui/badge";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    INITIAL_SYSTEM_USERS,
    SYSTEM_ROLE_OPTIONS,
    USER_STATUS_OPTIONS,
} from "@/data/user-roles";
import type {
    SystemRole,
    SystemUserFormValues,
    SystemUserItem,
    UserAccountStatus,
} from "@/types/user-role";

interface PendingRoleChange {
    user: SystemUserItem;
    nextRole: SystemRole;
}

interface PendingStatusChange {
    user: SystemUserItem;
    nextStatus: UserAccountStatus;
}

export function UserRoleManagementView() {
    const [users, setUsers] = useState<SystemUserItem[]>(INITIAL_SYSTEM_USERS);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRole, setSelectedRole] = useState<string>("Semua Peran");
    const [selectedStatus, setSelectedStatus] = useState<string>("Semua Status");

    const [formOpen, setFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<SystemUserItem | null>(null);

    // Confirmation dialog states
    const [pendingRoleChange, setPendingRoleChange] =
        useState<PendingRoleChange | null>(null);
    const [pendingStatusChange, setPendingStatusChange] =
        useState<PendingStatusChange | null>(null);

    const filteredUsers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return users.filter((user) => {
            const matchesRole =
                selectedRole === "Semua Peran" || user.role === selectedRole;
            const matchesStatus =
                selectedStatus === "Semua Status" || user.status === selectedStatus;
            const matchesSearch =
                !q ||
                user.name.toLowerCase().includes(q) ||
                user.position.toLowerCase().includes(q) ||
                user.np.toLowerCase().includes(q);

            return matchesRole && matchesStatus && matchesSearch;
        });
    }, [users, searchQuery, selectedRole, selectedStatus]);

    const handleConfirmRoleChange = () => {
        if (!pendingRoleChange) return;
        const { user, nextRole } = pendingRoleChange;
        setUsers((prev) =>
            prev.map((item) =>
                item.id === user.id ? { ...item, role: nextRole } : item
            )
        );
        setPendingRoleChange(null);
    };

    const handleConfirmStatusChange = () => {
        if (!pendingStatusChange) return;
        const { user, nextStatus } = pendingStatusChange;
        setUsers((prev) =>
            prev.map((item) =>
                item.id === user.id ? { ...item, status: nextStatus } : item
            )
        );
        setPendingStatusChange(null);
    };

    const handleSaveUser = (
        values: SystemUserFormValues,
        existingId?: string
    ) => {
        if (existingId) {
            setUsers((prev) =>
                prev.map((item) =>
                    item.id === existingId ? { ...values, id: existingId } : item
                )
            );
            return;
        }

        const created: SystemUserItem = {
            ...values,
            id: `usr-${Date.now()}`,
        };
        setUsers((prev) => [created, ...prev]);
    };

    return (
        <div className="max-w-[1400px] mx-auto space-y-4">
            {/* Single Compact Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="text-xs text-slate-500 flex items-center gap-1.5"
                    >
                        <span>Super Admin</span>
                        <span>/</span>
                        <span className="text-slate-700 font-medium">
              Kelola Pengguna &amp; Peran
            </span>
                    </nav>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                        Kelola Pengguna &amp; Peran
                    </h1>
                </div>

                <Button
                    type="button"
                    onClick={() => {
                        setEditingUser(null);
                        setFormOpen(true);
                    }}
                    className="h-9 px-3.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium self-start sm:self-auto cursor-pointer"
                >
                    <Plus className="size-4 mr-1" />
                    <span>Tambah Pengguna</span>
                </Button>
            </div>

            {/* Collapsible Role Access Summary (Closed by Default) */}
            <RoleSummaryAccordion />

            {/* Unified Toolbar + Table Container */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="p-3 border-b border-slate-200 space-y-2.5">
                    <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
                        <div className="relative flex-1">
                            <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <Input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama, jabatan, atau NP..."
                                className="h-9 pl-9 rounded-md border-slate-200 text-sm text-slate-800 placeholder:text-slate-400"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                            <Select
                                value={selectedRole}
                                onValueChange={(val) => setSelectedRole(val ?? "Semua Peran")}
                            >
                                <SelectTrigger className="w-full sm:w-[175px] h-9 rounded-md border-slate-200 text-xs font-medium text-slate-800">
                                    <SelectValue placeholder="Semua Peran" />
                                </SelectTrigger>
                                <SelectContent className="rounded-md">
                                    <SelectItem value="Semua Peran" className="text-xs">
                                        Semua Peran
                                    </SelectItem>
                                    {SYSTEM_ROLE_OPTIONS.map((role) => (
                                        <SelectItem key={role} value={role} className="text-xs">
                                            {role}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={selectedStatus}
                                onValueChange={(val) =>
                                    setSelectedStatus(val ?? "Semua Status")
                                }
                            >
                                <SelectTrigger className="w-full sm:w-[155px] h-9 rounded-md border-slate-200 text-xs font-medium text-slate-800">
                                    <SelectValue placeholder="Semua Status" />
                                </SelectTrigger>
                                <SelectContent className="rounded-md">
                                    <SelectItem value="Semua Status" className="text-xs">
                                        Semua Status
                                    </SelectItem>
                                    {USER_STATUS_OPTIONS.map((st) => (
                                        <SelectItem key={st} value={st} className="text-xs">
                                            {st}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <p className="text-xs text-slate-500 tabular-nums">
                        Menampilkan {filteredUsers.length} dari {users.length} pengguna
                        sistem
                    </p>
                </div>

                <SystemUserTable
                    items={filteredUsers}
                    onRequestRoleChange={(user, nextRole) =>
                        setPendingRoleChange({ user, nextRole })
                    }
                    onRequestStatusToggle={(user) =>
                        setPendingStatusChange({
                            user,
                            nextStatus: user.status === "Active" ? "Inactive" : "Active",
                        })
                    }
                    onEdit={(item) => {
                        setEditingUser(item);
                        setFormOpen(true);
                    }}
                />
            </div>

            {/* Add / Edit User Modal */}
            <SystemUserFormDialog
                open={formOpen}
                onOpenChange={setFormOpen}
                editingUser={editingUser}
                onSave={handleSaveUser}
            />

            {/* Role Change Confirmation Dialog */}
            <Dialog
                open={Boolean(pendingRoleChange)}
                onOpenChange={(open) => {
                    if (!open) setPendingRoleChange(null);
                }}
            >
                <DialogContent className="sm:max-w-[420px] rounded-lg border-slate-200">
                    <DialogHeader>
                        <DialogTitle className="text-base font-semibold text-slate-900">
                            Konfirmasi Perubahan Peran
                        </DialogTitle>
                        <DialogDescription className="text-xs text-slate-500">
                            Apakah Anda yakin ingin mengubah peran akses untuk{" "}
                            <strong className="font-semibold text-slate-800">
                                {pendingRoleChange?.user.name}
                            </strong>{" "}
                            (NP{" "}
                            <span className="font-mono tabular-nums">
                {pendingRoleChange?.user.np}
              </span>
                            )?
                        </DialogDescription>
                    </DialogHeader>

                    {pendingRoleChange && (
                        <div className="rounded-md border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-xs flex items-center justify-between gap-2">
                            <div className="space-y-0.5">
                <span className="text-[11px] text-slate-500 block">
                  Peran Sebelumnya
                </span>
                                <Badge
                                    variant="outline"
                                    className="rounded-md bg-white text-slate-700 border-slate-200 font-normal"
                                >
                                    {pendingRoleChange.user.role}
                                </Badge>
                            </div>
                            <span className="text-slate-400">&rarr;</span>
                            <div className="space-y-0.5 text-right">
                <span className="text-[11px] text-slate-500 block">
                  Peran Baru
                </span>
                                <Badge
                                    variant="outline"
                                    className="rounded-md bg-slate-900 text-white border-slate-900 font-medium"
                                >
                                    {pendingRoleChange.nextRole}
                                </Badge>
                            </div>
                        </div>
                    )}

                    <DialogFooter className="pt-1">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setPendingRoleChange(null)}
                            className="rounded-md text-xs cursor-pointer"
                        >
                            Batal
                        </Button>
                        <Button
                            type="button"
                            onClick={handleConfirmRoleChange}
                            className="rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs cursor-pointer"
                        >
                            Simpan Perubahan
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Status Activate / Deactivate Confirmation Dialog */}
            <Dialog
                open={Boolean(pendingStatusChange)}
                onOpenChange={(open) => {
                    if (!open) setPendingStatusChange(null);
                }}
            >
                <DialogContent className="sm:max-w-[420px] rounded-lg border-slate-200">
                    <DialogHeader>
                        <DialogTitle className="text-base font-semibold text-slate-900">
                            {pendingStatusChange?.nextStatus === "Active"
                                ? "Konfirmasi Aktivasi Pengguna"
                                : "Konfirmasi Nonaktifkan Pengguna"}
                        </DialogTitle>
                        <DialogDescription className="text-xs text-slate-500">
                            Apakah Anda yakin ingin mengubah status akun{" "}
                            <strong className="font-semibold text-slate-800">
                                {pendingStatusChange?.user.name}
                            </strong>{" "}
                            (NP{" "}
                            <span className="font-mono tabular-nums">
                {pendingStatusChange?.user.np}
              </span>
                            ) menjadi{" "}
                            <strong className="font-semibold text-slate-800">
                                {pendingStatusChange?.nextStatus}
                            </strong>
                            ?
                        </DialogDescription>
                    </DialogHeader>

                    {pendingStatusChange && (
                        <div className="rounded-md border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-xs flex items-center justify-between gap-2">
                            <div className="space-y-0.5">
                <span className="text-[11px] text-slate-500 block">
                  Status Saat Ini
                </span>
                                <Badge
                                    variant="outline"
                                    className={
                                        pendingStatusChange.user.status === "Active"
                                            ? "rounded-md bg-emerald-50 text-emerald-700 border-emerald-200 font-medium"
                                            : "rounded-md bg-slate-100 text-slate-600 border-slate-200 font-normal"
                                    }
                                >
                                    {pendingStatusChange.user.status}
                                </Badge>
                            </div>
                            <span className="text-slate-400">&rarr;</span>
                            <div className="space-y-0.5 text-right">
                <span className="text-[11px] text-slate-500 block">
                  Status Baru
                </span>
                                <Badge
                                    variant="outline"
                                    className={
                                        pendingStatusChange.nextStatus === "Active"
                                            ? "rounded-md bg-emerald-50 text-emerald-700 border-emerald-200 font-medium"
                                            : "rounded-md bg-slate-100 text-slate-600 border-slate-200 font-normal"
                                    }
                                >
                                    {pendingStatusChange.nextStatus}
                                </Badge>
                            </div>
                        </div>
                    )}

                    <DialogFooter className="pt-1">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setPendingStatusChange(null)}
                            className="rounded-md text-xs cursor-pointer"
                        >
                            Batal
                        </Button>
                        <Button
                            type="button"
                            variant={
                                pendingStatusChange?.nextStatus === "Inactive"
                                    ? "destructive"
                                    : "default"
                            }
                            onClick={handleConfirmStatusChange}
                            className={
                                pendingStatusChange?.nextStatus === "Active"
                                    ? "rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs cursor-pointer"
                                    : "rounded-md text-xs cursor-pointer"
                            }
                        >
                            {pendingStatusChange?.nextStatus === "Active"
                                ? "Aktifkan Pengguna"
                                : "Nonaktifkan Pengguna"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}