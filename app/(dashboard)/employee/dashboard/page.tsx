import { Clock, Sparkles, Check } from "lucide-react";

interface CompetencyItem {
    name: string;
    percentage: number;
    variant: "emerald" | "blue";
}

interface EmployeeKpiItem {
    title: string;
    value: string;
    subtitle: string;
    subtitleColor: string;
    prefix?: string;
}

interface ScheduleItem {
    id: number;
    title: string;
    meta: string;
    badgeText: string;
    badgeClass: string;
    iconType: "clock" | "sparkles" | "check";
    iconBoxClass: string;
}

interface EmployeeActivityItem {
    id: number;
    titleParts: { text: string; bold?: boolean }[];
    time: string;
}

const COMPETENCIES: CompetencyItem[] = [
    {
        name: "Perawatan Mesin Cetak",
        percentage: 90,
        variant: "emerald",
    },
    {
        name: "K3 Industri",
        percentage: 95,
        variant: "emerald",
    },
    {
        name: "Hidrolik & Pneumatik",
        percentage: 62,
        variant: "blue",
    },
];

const EMPLOYEE_KPIS: EmployeeKpiItem[] = [
    {
        title: "PELATIHAN DIIKUTI",
        value: "9",
        subtitle: "2 tahun ini",
        subtitleColor: "text-emerald-600",
        prefix: "▲",
    },
    {
        title: "SERTIFIKASI AKTIF",
        value: "3",
        subtitle: "1 akan kedaluwarsa",
        subtitleColor: "text-emerald-600",
    },
    {
        title: "JAM BELAJAR (LMS)",
        value: "46j",
        subtitle: "6j bulan ini",
        subtitleColor: "text-emerald-600",
        prefix: "▲",
    },
    {
        title: "E-LEARNING PATH",
        value: "3/5",
        subtitle: "2 tahap tersisa",
        subtitleColor: "text-amber-600",
    },
];

const UPCOMING_SCHEDULES: ScheduleItem[] = [
    {
        id: 1,
        title: "Hidrolik & Pneumatik Lanjutan",
        meta: "Pelatihan · Offline, Karawang",
        badgeText: "12–13 Sep 2026",
        badgeClass: "bg-indigo-50 text-indigo-600",
        iconType: "clock",
        iconBoxClass: "bg-indigo-50 text-indigo-600",
    },
    {
        id: 2,
        title: "Sertifikasi Ahli K3 Muda",
        meta: "Sertifikasi · LSP Peruri",
        badgeText: "Rekomendasi",
        badgeClass: "bg-purple-50 text-purple-600",
        iconType: "sparkles",
        iconBoxClass: "bg-purple-50 text-purple-600",
    },
    {
        id: 3,
        title: "Teknik dan Penerapan 5S",
        meta: "Pelatihan · 16–17 Apr 2026",
        badgeText: "Selesai",
        badgeClass: "bg-emerald-50 text-emerald-700",
        iconType: "check",
        iconBoxClass: "bg-emerald-50 text-emerald-700",
    },
];

const EMPLOYEE_ACTIVITIES: EmployeeActivityItem[] = [
    {
        id: 1,
        titleParts: [
            { text: "Evaluasi " },
            { text: "LMS", bold: true },
            { text: " untuk pelatihan 5S telah dinilai — skor " },
            { text: "92", bold: true },
            { text: "." },
        ],
        time: "2 hari lalu",
    },
    {
        id: 2,
        titleParts: [
            { text: "Atasan menyetujui " },
            { text: "SPPD", bold: true },
            { text: " ke Bandung." },
        ],
        time: "4 hari lalu",
    },
    {
        id: 3,
        titleParts: [{ text: "Job Profile Anda diperbarui oleh Admin." }],
        time: "1 minggu lalu",
    },
    {
        id: 4,
        titleParts: [
            { text: "Sertifikat " },
            { text: "Internalisasi GCG", bold: true },
            { text: " diterbitkan." },
        ],
        time: "3 minggu lalu",
    },
];

function ScheduleIcon({ type }: { type: ScheduleItem["iconType"] }) {
    if (type === "clock") return <Clock className="w-4 h-4" />;
    if (type === "sparkles") return <Sparkles className="w-4 h-4" />;
    return <Check className="w-4 h-4" />;
}

export default function EmployeeDashboardPage() {
    const profileCompletion = 85;

    return (
        <div className="max-w-[1400px] mx-auto space-y-6">
            {/* Screen Header */}
            <div>
                <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    SCREEN – PEGAWAI
                </p>
                <div className="flex items-center gap-3 mt-1">
                    <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                        Dashboard Saya
                    </h1>
                    <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
            Data pribadi saja
          </span>
                </div>
            </div>

            {/* Outer Container */}
            <div className="bg-white/70 border border-slate-200/80 rounded-3xl p-5 sm:p-6 space-y-5">
                {/* Greeting Header */}
                <div className="bg-gradient-to-r from-[#F5F4FD] to-[#F8F6FE] border border-indigo-100/70 rounded-2xl px-6 py-4">
                    <span className="text-xs font-medium text-slate-500">Dashboard</span>
                    <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5 flex items-center gap-2">
                        <span>Halo, Rian</span>
                        <span role="img" aria-label="melambaikan tangan">
              👋
            </span>
                    </h2>
                </div>

                {/* Employee Profile Banner Card */}
                <div className="relative overflow-hidden rounded-2xl bg-adelaide-gradient p-6 text-white shadow-md shadow-indigo-500/15">
                    {/* Decorative subtle ring */}
                    <div className="pointer-events-none absolute -right-12 -top-12 w-52 h-52 rounded-full border-[24px] border-white/10" />

                    <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
                        <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0 text-xl font-bold tracking-wide">
                            RS
                        </div>

                        <div className="space-y-2.5">
                            <h3 className="text-xl font-extrabold tracking-tight">
                                Rian Saputra
                            </h3>

                            <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs">
                                <div>
                  <span className="block text-[10px] font-semibold tracking-wider text-white/70 uppercase">
                    NP
                  </span>
                                    <span className="font-semibold">08812</span>
                                </div>

                                <div>
                  <span className="block text-[10px] font-semibold tracking-wider text-white/70 uppercase">
                    UNIT KERJA
                  </span>
                                    <span className="font-semibold">Unit Mesin A</span>
                                </div>

                                <div>
                  <span className="block text-[10px] font-semibold tracking-wider text-white/70 uppercase">
                    JOB GRADE
                  </span>
                                    <span className="font-semibold">Grade 7</span>
                                </div>
                            </div>

                            <div>
                <span className="inline-block bg-white/15 border border-white/20 text-white text-xs font-medium px-3.5 py-1 rounded-full">
                  Teknisi Mekanikal
                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Job Fit & AI Recommendation Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Job Fit Saya (7 cols) */}
                    <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
                        <div className="flex items-start gap-2.5 mb-5">
                            <span className="w-1 h-5 rounded-full bg-indigo-500 mt-0.5 shrink-0" />
                            <div>
                                <h3 className="text-base font-bold text-slate-900">
                                    Job Fit Saya
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    Kesesuaian kompetensi terhadap standar jabatan · 8/11
                                    kriteria terpenuhi
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {COMPETENCIES.map((item) => {
                                const barColor =
                                    item.variant === "emerald"
                                        ? "bg-emerald-600"
                                        : "bg-blue-600";

                                return (
                                    <div key={item.name} className="space-y-1.5">
                                        <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">
                        {item.name}
                      </span>
                                            <span className="font-bold text-slate-900">
                        {item.percentage}%
                      </span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${barColor} transition-all duration-500`}
                                                style={{ width: `${item.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Rekomendasi AI (5 cols) */}
                    <div className="lg:col-span-5 bg-gradient-to-br from-[#F7F6FF] to-[#F3F5FE] rounded-2xl border border-indigo-100/90 p-6 shadow-2xs flex flex-col justify-between">
                        <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-indigo-600 text-white text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-2xs">
                <Sparkles className="w-3 h-3" />
                REKOMENDASI AI
              </span>

                            <p className="text-sm text-slate-700 leading-relaxed">
                                Selesaikan{" "}
                                <strong className="font-bold text-slate-900">
                                    Hidrolik & Pneumatik Lanjutan
                                </strong>{" "}
                                untuk menaikkan Job Fit Anda ke{" "}
                                <strong className="font-bold text-slate-900">82%</strong> dan
                                mendekati syarat Kepala Unit Mesin.
                            </p>
                        </div>

                        <div className="pt-6 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600">
                  Kelengkapan Profil
                </span>
                                <span className="font-bold text-slate-900">
                  {profileCompletion}%
                </span>
                            </div>
                            <div className="h-2 w-full bg-indigo-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-adelaide-gradient transition-all duration-500"
                                    style={{ width: `${profileCompletion}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4 KPI Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {EMPLOYEE_KPIS.map((kpi) => (
                        <div
                            key={kpi.title}
                            className="bg-white rounded-2xl border border-slate-200/80 border-t-2 border-t-blue-500 p-5 shadow-2xs flex flex-col justify-between"
                        >
              <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                {kpi.title}
              </span>
                            <div className="text-3xl font-extrabold text-slate-900 my-2.5 tracking-tight">
                                {kpi.value}
                            </div>
                            <div
                                className={`flex items-center gap-1.5 text-xs font-semibold ${kpi.subtitleColor}`}
                            >
                                {kpi.prefix && <span className="text-[10px]">{kpi.prefix}</span>}
                                <span>{kpi.subtitle}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom 2-Column Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {/* Pelatihan & Sertifikasi Mendatang */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
                        <div className="flex items-start gap-2.5 mb-5">
                            <span className="w-1 h-5 rounded-full bg-indigo-500 mt-0.5 shrink-0" />
                            <div>
                                <h3 className="text-base font-bold text-slate-900">
                                    Pelatihan & Sertifikasi Mendatang
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    Jadwal yang sudah terdaftar atas nama Anda
                                </p>
                            </div>
                        </div>

                        <div className="divide-y divide-slate-100">
                            {UPCOMING_SCHEDULES.map((item) => (
                                <div
                                    key={item.id}
                                    className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                                >
                                    <div className="flex items-center gap-3.5 min-w-0">
                                        <div
                                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.iconBoxClass}`}
                                        >
                                            <ScheduleIcon type={item.iconType} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold text-slate-900 truncate">
                                                {item.title}
                                            </p>
                                            <p className="text-xs text-slate-400 mt-0.5 truncate">
                                                {item.meta}
                                            </p>
                                        </div>
                                    </div>

                                    <span
                                        className={`text-[11px] font-semibold px-3 py-1 rounded-full shrink-0 whitespace-nowrap ${item.badgeClass}`}
                                    >
                    {item.badgeText}
                  </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Aktivitas Terbaru */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
                        <div className="flex items-start gap-2.5 mb-5">
                            <span className="w-1 h-5 rounded-full bg-indigo-500 mt-0.5 shrink-0" />
                            <div>
                                <h3 className="text-base font-bold text-slate-900">
                                    Aktivitas Terbaru
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    Riwayat singkat pada akun Anda
                                </p>
                            </div>
                        </div>

                        <div className="divide-y divide-slate-100">
                            {EMPLOYEE_ACTIVITIES.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="py-3.5 first:pt-1 last:pb-1 flex items-start gap-3"
                                >
                                    <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                                    <div>
                                        <p className="text-[13px] text-slate-700 leading-snug">
                                            {activity.titleParts.map((part, idx) =>
                                                part.bold ? (
                                                    <strong
                                                        key={idx}
                                                        className="font-semibold text-slate-900"
                                                    >
                                                        {part.text}
                                                    </strong>
                                                ) : (
                                                    <span key={idx}>{part.text}</span>
                                                )
                                            )}
                                        </p>
                                        <span className="text-[11px] text-slate-400 mt-1 block">
                      {activity.time}
                    </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}