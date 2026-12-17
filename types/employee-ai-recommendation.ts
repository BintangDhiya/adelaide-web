export type RecommendationHistoryStatus = "Sudah Dilihat" | "Terkirim";

export interface JobFitMetricItem {
    id: string;
    label: string;
    score: number;
    tone: "emerald" | "indigo";
}

export interface RecommendationHistoryItem {
    id: string;
    date: string;
    summary: string;
    status: RecommendationHistoryStatus;
}

export interface EmployeeAiRecommendationData {
    title: string;
    disclaimer: string;
    criteriaSummary: string;
    jobFitMetrics: JobFitMetricItem[];
    highlightRecommendation: {
        prefix: string;
        programName: string;
        suffix: string;
        profileCompleteness: number;
    };
    history: RecommendationHistoryItem[];
}