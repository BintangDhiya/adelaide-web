// types/dashboard.ts
export type PeriodKey = "juli-2026" | "juni-2026" | "mei-2026";

export interface KpiSummaryItem {
    id: string;
    label: string;
    value: string;
    trendText: string;
    tone: "positive" | "warning" | "neutral";
}

export interface JobGradeItem {
    grade: string;
    count: number;
    max: number;
}

export interface ActivityFeedItem {
    id: string;
    prefix?: string;
    highlight?: string;
    suffix?: string;
    timestamp: string;
}