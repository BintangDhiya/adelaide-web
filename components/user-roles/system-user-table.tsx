"use client";

import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { SYSTEM_ROLE_OPTIONS } from "@/data/user-roles";
import type { SystemRole, SystemUserItem } from "@/types/user-role";

interface SystemUserTableProps {
    items: SystemUserItem[];
    onRequestRoleChange: (user: SystemUserItem, nextRole: SystemRole) => void;
    onRequestStatusToggle: (user: SystemUserItem) => void;
    onEdit: (user: SystemUserItem) => void;
}

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "PG";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function SystemUserTable({
                                    items,
                                    onRequestRoleChange,
                                    onRequestStatusToggle,
                                    onEdit,
                                }: SystemUserTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50 border-b border-slate-200">
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[240px]">
                        User
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        NP
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase whitespace-nowrap">
                        Status
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase min-w-[165px]">
                        Role
                    </TableHead>
                    <TableHead className="px-3 py-2.5 text-xs font-semibold text-slate-600 uppercase text-right whitespace-nowrap">
                        Actions
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {items.length === 0 ? (
                    <TableRow>
                        <TableCell
                            colSpan={5}
                            className="px-3 py-10 text-center text-xs text-slate-500"
                        >
                            Tidak ada pengguna sistem yang sesuai dengan pencarian atau filter.
                        </TableCell>
                    </TableRow>
                ) : (
                    items.map((user) => {
                        const isActive = user.status === "Active";

                        return (
                            <TableRow
                                key={user.id}
                                className="border-b border-slate-100 hover:bg-slate-50/70 align-middle"
                            >
                                <TableCell className="px-3 py-2.5 whitespace-normal">
                                    <div className="flex items-center gap-2.5">
                                        <div className="size-8 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                                            {getInitials(user.name)}
                                        </div>
                                        <div className="min-w-0 leading-tight">
                                            <p className="text-sm font-medium text-slate-900 truncate">
                                                {user.name}
                                            </p>
                                            <p className="text-xs text-slate-500 truncate mt-0.5">
                                                {user.position}
                                            </p>
                                        </div>
                                    </div>
                                </TableCell>

                                <TableCell className="px-3 py-2.5 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                                    {user.np}
                                </TableCell>

                                <TableCell className="px-3 py-2.5 whitespace-nowrap">
                                    <Badge
                                        variant="outline"
                                        className={
                                            isActive
                                                ? "rounded-md bg-emerald-50 text-emerald-700 border-emerald-200 font-medium"
                                                : "rounded-md bg-slate-100 text-slate-600 border-slate-200 font-normal"
                                        }
                                    >
                                        {user.status}
                                    </Badge>
                                </TableCell>

                                <TableCell className="px-3 py-2.5 whitespace-nowrap">
                                    <div className="relative inline-flex items-center">
                                        <select
                                            aria-label={`Peran untuk ${user.name}`}
                                            value={user.role}
                                            onChange={(e) => {
                                                const nextRole = e.target.value as SystemRole;
                                                if (nextRole !== user.role) {
                                                    onRequestRoleChange(user, nextRole);
                                                }
                                            }}
                                            className="h-8 appearance-none rounded-md border border-slate-200 bg-white pl-2.5 pr-7 text-xs font-medium text-slate-800 hover:bg-slate-50 focus:border-slate-400 focus:outline-none cursor-pointer"
                                        >
                                            {SYSTEM_ROLE_OPTIONS.map((roleOption) => (
                                                <option key={roleOption} value={roleOption}>
                                                    {roleOption}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="size-3.5 text-slate-400 pointer-events-none absolute right-2" />
                                    </div>
                                </TableCell>

                                <TableCell className="px-3 py-2.5 text-right whitespace-nowrap">
                                    <div className="inline-flex items-center justify-end gap-1.5">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => onRequestStatusToggle(user)}
                                            className="h-8 px-2.5 rounded-md border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                                        >
                                            {isActive ? "Deactivate" : "Activate"}
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => onEdit(user)}
                                            className="h-8 px-2.5 rounded-md border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                                        >
                                            Edit
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        );
                    })
                )}
            </TableBody>
        </Table>
    );
}