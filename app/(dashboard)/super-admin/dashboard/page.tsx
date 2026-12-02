export default function SuperAdminDashboardPage() {
    return (
        <div className="max-w-[1400px] mx-auto space-y-6">
            <div>
                <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                    SCREEN – SUPER ADMIN
                </p>
                <div className="flex items-center gap-3 mt-1">
                    <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                        Dashboard Super Admin
                    </h1>
                    <span className="bg-slate-900 text-white text-xs font-semibold px-3 py-1 rounded-full">
            Kontrol Sistem
          </span>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/70 p-6">
                <h2 className="text-base font-bold text-slate-900">
                    Ringkasan Akses & Pengguna Sistem
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                    Kelola direktori karyawan serta hak akses peran (Admin HR, Super Admin, Pegawai).
                </p>
            </div>
        </div>
    );
}