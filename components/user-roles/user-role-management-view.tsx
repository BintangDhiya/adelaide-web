"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { RoleSummaryAccordion } from "@/components/user-roles/role-summary-accordion";
import { SystemUserFormDialog } from "@/components/user-roles/system-user-form-dialog";
import { SystemUserTable } from "@/components/user-roles/system-user-table";
import { Button } from "@/components/ui/button";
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
} from "@/types/user-role";

export function UserRoleManagementView() {
    const [users, setUsers] = useState<SystemUserItem[]>(INITIAL_SYSTEM_USERS);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRole, setSelectedRole] = useState<string>("Semua Peran");
    const [selectedStatus, setSelectedStatus] = useState<string>("Semua Status");

    const [formOpen, setFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<SystemUserItem | null>(null);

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

    const handleRoleChange = (id: string, role: SystemRole) => {
        setUsers((prev) =>
            prev.map((item) => (item.id === id ? { ...item, role } : item))
        );
    };

    const handleToggleStatus = (target: SystemUserItem) => {
        const nextStatus = target.status === "Active" ? "Inactive" : "Active";
        setUsers((prev) =>
            prev.map((item) =>
                item.id === target.id ? { ...item, status: nextStatus } : item
            )
        );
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
                    onRoleChange={handleRoleChange}
                    onToggleStatus={handleToggleStatus}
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
        </div>
    );
}