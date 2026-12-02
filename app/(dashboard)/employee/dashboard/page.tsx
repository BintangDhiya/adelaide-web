export default function EmployeeDashboardPage() {
    return (
        <div className="max-w-[1400px] mx-auto space-y-6">
            <div>
                <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    SCREEN – PEGAWAI / USER
                </p>
                <div className="flex items-center gap-3 mt-1">
                    <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                        Dashboard Saya
                    </h1>
                    <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
            Profil & Pengembangan
          </span>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/70 p-6">
                <h2 className="text-base font-bold text-slate-900">
                    Ringkasan Talenta & Kompetensi Pribadi
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                    Akses rekomendasi AI, struktur organisasi, job profile, job family, dan profil Anda.
                </p>
            </div>
        </div>
    );
}