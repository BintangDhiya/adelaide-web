"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { OrganizationChartCanvas } from "@/components/organization-structure/organization-chart-canvas";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    FOCUS_POSITION_OPTIONS,
    ORGANIZATION_CHART_DATA,
    POSITION_TARGET_UNIT_MAP,
} from "@/data/organization-structure";

export type OrganizationViewRole = "admin" | "employee";

interface OrganizationStructureViewProps {
    role?: OrganizationViewRole;
}

export function OrganizationStructureView({
                                              role = "admin",
                                          }: OrganizationStructureViewProps) {
    const [selectedPosition, setSelectedPosition] = useState<string>(
        FOCUS_POSITION_OPTIONS[0]
    );
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
        POSITION_TARGET_UNIT_MAP[FOCUS_POSITION_OPTIONS[0]] ?? null
    );

    const handlePositionChange = (nextPosition: string) => {
        setSelectedPosition(nextPosition);
        const mappedUnitId = POSITION_TARGET_UNIT_MAP[nextPosition] ?? null;
        setSelectedNodeId(mappedUnitId);
    };

    const isAdmin = role === "admin";

    return (
        <div className="max-w-[1400px] mx-auto space-y-4">
            {/* Compact Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                    <nav
                        aria-label="Breadcrumb"
                        className="text-xs text-slate-500 flex items-center gap-1.5"
                    >
                        <span>{isAdmin ? "Admin" : "Pegawai"}</span>
                        <span>/</span>
                        <span className="text-slate-700 font-medium">
              Struktur Organisasi
            </span>
                    </nav>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-900 mt-0.5">
                        Struktur Organisasi Perum Peruri
                    </h1>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <Select
                        value={selectedPosition}
                        onValueChange={(val) =>
                            handlePositionChange(val ?? FOCUS_POSITION_OPTIONS[0])
                        }
                    >
                        <SelectTrigger className="w-full sm:w-[310px] h-9 rounded-md border-slate-200 bg-white text-xs font-medium text-slate-800">
                            <SelectValue placeholder="Pilih posisi" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md">
                            {FOCUS_POSITION_OPTIONS.map((position) => (
                                <SelectItem
                                    key={position}
                                    value={position}
                                    className="text-xs"
                                >
                                    {position}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {isAdmin && (
                        <Button
                            type="button"
                            className="h-9 px-3.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium shrink-0 cursor-pointer"
                        >
                            <Plus className="size-4 mr-1" />
                            <span>Kelola Struktur</span>
                        </Button>
                    )}
                </div>
            </div>

            {/* Organizational Hierarchy Chart */}
            <OrganizationChartCanvas
                chartData={ORGANIZATION_CHART_DATA}
                highlightedNodeId={selectedNodeId}
                onSelectNode={(nodeId) => setSelectedNodeId(nodeId)}
            />
        </div>
    );
}