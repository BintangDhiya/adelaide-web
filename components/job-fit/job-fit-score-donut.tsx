"use client";

interface JobFitScoreDonutProps {
    score: number;
    technicalContribution: number; // 0.50 * technicalScore
    behavioralContribution: number; // 0.25 * behavioralScore
    certificationContribution: number; // 0.25 * certificationScore
}

export function JobFitScoreDonut({
                                     score,
                                     technicalContribution,
                                     behavioralContribution,
                                     certificationContribution,
                                 }: JobFitScoreDonutProps) {
    const radius = 52;
    const circumference = 2 * Math.PI * radius;

    // Normalisasi kontribusi terhadap total 100 poin
    const total = Math.max(
        1,
        technicalContribution + behavioralContribution + certificationContribution
    );

    const segments = [
        {
            label: "Teknis",
            value: technicalContribution,
            color: "#0f172a", // slate-900
        },
        {
            label: "Perilaku",
            value: behavioralContribution,
            color: "#2563eb", // blue-600
        },
        {
            label: "Sertifikasi",
            value: certificationContribution,
            color: "#0d9488", // teal-600
        },
    ];

    let accumulatedRatio = 0;

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative size-36 flex items-center justify-center">
                <svg
                    viewBox="0 0 132 132"
                    className="size-full -rotate-90"
                    role="img"
                    aria-label={`Donut chart Job Fit Score ${score}%`}
                >
                    {/* Track sisa menuju 100% */}
                    <circle
                        cx="66"
                        cy="66"
                        r={radius}
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="12"
                    />

                    {segments.map((seg) => {
                        const ratio = Math.max(0, seg.value) / total;
                        const length = ratio * circumference * (score / 100);
                        const offset =
                            -accumulatedRatio * circumference * (score / 100);
                        accumulatedRatio += ratio;

                        return (
                            <circle
                                key={seg.label}
                                cx="66"
                                cy="66"
                                r={radius}
                                fill="none"
                                stroke={seg.color}
                                strokeWidth="12"
                                strokeDasharray={`${length} ${circumference}`}
                                strokeDashoffset={offset}
                                strokeLinecap="butt"
                            />
                        );
                    })}
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-semibold text-slate-900 tabular-nums leading-none">
                        {score}%
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wide mt-1">
                        Job Fit
                    </span>
                </div>
            </div>

            {/* Legenda kontribusi */}
            <div className="w-full grid grid-cols-3 gap-1.5 text-[11px]">
                <div className="rounded-md bg-slate-50 border border-slate-200 px-2 py-1.5 text-center">
                    <span className="inline-flex items-center gap-1 text-slate-600">
                        <span className="size-2 rounded-full bg-slate-900" />
                        Teknis
                    </span>
                    <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                        +{technicalContribution.toFixed(1)}
                    </p>
                </div>
                <div className="rounded-md bg-slate-50 border border-slate-200 px-2 py-1.5 text-center">
                    <span className="inline-flex items-center gap-1 text-slate-600">
                        <span className="size-2 rounded-full bg-blue-600" />
                        Perilaku
                    </span>
                    <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                        +{behavioralContribution.toFixed(1)}
                    </p>
                </div>
                <div className="rounded-md bg-slate-50 border border-slate-200 px-2 py-1.5 text-center">
                    <span className="inline-flex items-center gap-1 text-slate-600">
                        <span className="size-2 rounded-full bg-teal-600" />
                        Sertif.
                    </span>
                    <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                        +{certificationContribution.toFixed(1)}
                    </p>
                </div>
            </div>
        </div>
    );
}