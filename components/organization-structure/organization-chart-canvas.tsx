"use client";

import type {
    OrgNodeItem,
    OrganizationChartData,
} from "@/types/organization-structure";

interface OrganizationChartCanvasProps {
    chartData: OrganizationChartData;
    highlightedNodeId: string | null;
    onSelectNode: (nodeId: string) => void;
}

interface OrgNodeCardProps {
    node: OrgNodeItem;
    isHighlighted: boolean;
    onClick: () => void;
}

function OrgNodeCard({ node, isHighlighted, onClick }: OrgNodeCardProps) {
    let baseStyle = "";

    if (node.variant === "root") {
        baseStyle =
            "bg-slate-900 text-white border-slate-900 hover:bg-slate-800 font-semibold";
    } else if (node.variant === "directorate") {
        baseStyle =
            "bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700 font-semibold";
    } else if (node.variant === "support") {
        baseStyle =
            "bg-white text-slate-800 border-slate-300 hover:bg-slate-50 font-medium";
    } else {
        baseStyle =
            "bg-indigo-50/70 text-slate-800 border-indigo-200/70 hover:bg-indigo-50 font-medium";
    }

    const ringStyle = isHighlighted
        ? "ring-2 ring-indigo-500 ring-offset-2 border-indigo-600"
        : "";

    return (
        <button
            type="button"
            onClick={onClick}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-center text-xs leading-snug transition-all cursor-pointer ${baseStyle} ${ringStyle}`}
        >
            {node.title}
        </button>
    );
}

export function OrganizationChartCanvas({
                                            chartData,
                                            highlightedNodeId,
                                            onSelectNode,
                                        }: OrganizationChartCanvasProps) {
    return (
        <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-6 overflow-x-auto">
            <div className="min-w-[960px] space-y-6">
                {/* Top Row: Direktorat Utama & Dewan Pengawas */}
                <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center gap-8">
                        {chartData.rootNodes.map((root, index) => (
                            <div key={root.id} className="flex items-center gap-8">
                                <div className="w-[180px]">
                                    <OrgNodeCard
                                        node={root}
                                        isHighlighted={highlightedNodeId === root.id}
                                        onClick={() => onSelectNode(root.id)}
                                    />
                                </div>
                                {index === 0 && (
                                    <div className="w-8 border-t border-dashed border-slate-300" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Vertical connector down to horizontal tree bar */}
                    <div className="w-px h-6 bg-slate-200" />
                </div>

                {/* Subject Matter Experts Sub-branch */}
                <div className="grid grid-cols-5 gap-4 items-center">
                    <div className="flex flex-col items-center">
                        <div className="w-full max-w-[190px]">
                            <OrgNodeCard
                                node={chartData.expertNode}
                                isHighlighted={highlightedNodeId === chartData.expertNode.id}
                                onClick={() => onSelectNode(chartData.expertNode.id)}
                            />
                        </div>
                        <div className="w-px h-4 bg-slate-200" />
                    </div>
                    <div className="col-span-4" />
                </div>

                {/* Horizontal Connector Across 5 Columns */}
                <div className="border-t border-slate-200" />

                {/* 5-Column Structure (4 Directorates + 1 Side Function Column) */}
                <div className="grid grid-cols-5 gap-4 items-start">
                    {chartData.columns.map((col) => (
                        <div key={col.id} className="flex flex-col items-center">
                            <div className="w-px h-3 bg-slate-200" />

                            <div className="w-full">
                                <OrgNodeCard
                                    node={col.directorate}
                                    isHighlighted={highlightedNodeId === col.directorate.id}
                                    onClick={() => onSelectNode(col.directorate.id)}
                                />
                            </div>

                            <div className="space-y-3 w-full mt-3">
                                {col.units.map((unit) => (
                                    <div key={unit.id} className="flex flex-col items-center">
                                        <div className="w-px h-3 border-l border-dashed border-slate-300" />
                                        <div className="w-full">
                                            <OrgNodeCard
                                                node={unit}
                                                isHighlighted={highlightedNodeId === unit.id}
                                                onClick={() => onSelectNode(unit.id)}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Fifth Column: Strategic Planning, Corporate Secretary, Internal Audit */}
                    <div className="flex flex-col items-center space-y-3 pt-3">
                        {chartData.sideColumnUnits.map((sideUnit, idx) => (
                            <div key={sideUnit.id} className="flex flex-col items-center w-full">
                                {idx > 0 && (
                                    <div className="w-px h-3 border-l border-dashed border-slate-300 mb-3" />
                                )}
                                <div className="w-full">
                                    <OrgNodeCard
                                        node={sideUnit}
                                        isHighlighted={highlightedNodeId === sideUnit.id}
                                        onClick={() => onSelectNode(sideUnit.id)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}