"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutGrid,
    Network,
    FileSpreadsheet,
    Users,
    Monitor,
    Target,
    Award,
    UserCheck,
    Sparkles,
    Briefcase,
    User,
    LogOut,
    type LucideIcon,
} from "lucide-react";
import { ROLE_COOKIE_NAME, type UserRole } from "@/lib/rbac";

interface NavItem {
    label: string;
    href: string;
    icon: LucideIcon;
}

interface RoleSectionConfig {
    sectionTitle: string;
    badgeClass: string;
    items: NavItem[];
}

const ROLE_MENU_CONFIG: Record<UserRole, RoleSectionConfig> = {
    ADMIN_HR: {
        sectionTitle: "TAMPILAN ADMIN / HR",
        badgeClass:
            "bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-bold inline-block",
        items: [
            { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
            { label: "Struktur Organisasi", href: "/struktur-organisasi", icon: Network },
            { label: "Job Profile", href: "/job-profile", icon: FileSpreadsheet },
            { label: "Direktori Karyawan", href: "/direktori-karyawan", icon: Users },
            { label: "Direktori Kompetensi", href: "/kompetensi", icon: Monitor },
            { label: "TNA", href: "/tna", icon: Target },
            { label: "Skema Sertifikasi", href: "/sertifikasi", icon: Award },
        ],
    },
    SUPER_ADMIN: {
        sectionTitle: "TAMPILAN SUPER ADMIN",
        badgeClass:
            "bg-slate-900 text-white px-3 py-1 rounded-full font-bold inline-block",
        items: [
            { label: "Dashboard", href: "/super-admin/dashboard", icon: LayoutGrid },
            { label: "Direktori Karyawan", href: "/super-admin/karyawan", icon: Users },
            {
                label: "Kelola Pengguna & Peran",
                href: "/super-admin/pengguna-peran",
                icon: UserCheck,
            },
        ],
    },
    EMPLOYEE: {
        sectionTitle: "TAMPILAN PEGAWAI / USER",
        badgeClass:
            "bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-bold inline-block",
        items: [
            { label: "Dashboard Saya", href: "/employee/dashboard", icon: LayoutGrid },
            {
                label: "Rekomendasi AI Saya",
                href: "/employee/rekomendasi-ai",
                icon: Sparkles,
            },
            {
                label: "Struktur Organisasi",
                href: "/employee/struktur-organisasi",
                icon: Network,
            },
            {
                label: "Job Profile Saya",
                href: "/employee/job-profile",
                icon: FileSpreadsheet,
            },
            {
                label: "Job Family Saya",
                href: "/employee/job-family",
                icon: Briefcase,
            },
            { label: "Profil Saya", href: "/employee/profil", icon: User },
        ],
    },
};

const MINI_PROFILE = {
    initials: "RS",
    name: "Rian Saputra",
    np: "08812",
};

interface SidebarProps {
    role?: UserRole;
}

export function Sidebar({ role = "ADMIN_HR" }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const currentSection = ROLE_MENU_CONFIG[role];

    const handleLogout = () => {
        document.cookie = `${ROLE_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
        router.push("/login");
        router.refresh();
    };

    return (
        <aside className="w-64 shrink-0 bg-white border-r border-slate-200/80 flex flex-col justify-between h-full overflow-y-auto">
            <div>
                {/* Brand Header */}
                <div className="p-5 border-b border-slate-100 flex items-center gap-3">
                    <div className="w-12 h-10 rounded-xl border border-slate-200/80 flex items-center justify-center shrink-0 bg-slate-50/50">
            <span className="text-[10px] font-extrabold text-blue-900 tracking-tighter">
              PERURI
            </span>
                    </div>
                    <div>
                        <div className="font-extrabold text-sm text-slate-900 tracking-tight">
                            ADELAIDE
                        </div>
                        <p className="text-[11px] text-slate-400 leading-tight mt-0.5">
                            Manajemen Talenta · Perum Peruri
                        </p>
                    </div>
                </div>

                {/* Single Active Role Navigation */}
                <nav className="px-3 py-5">
                    <div className="px-2 mb-3">
            <span
                className={`text-[10px] tracking-wider ${currentSection.badgeClass}`}
            >
              {currentSection.sectionTitle}
            </span>
                    </div>

                    <div className="space-y-1">
                        {currentSection.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] transition-colors ${
                                        isActive
                                            ? "bg-indigo-50/90 text-indigo-600 font-semibold"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
                                    }`}
                                >
                                    <Icon
                                        className={`w-4 h-4 shrink-0 ${
                                            isActive ? "text-indigo-600" : "text-indigo-400"
                                        }`}
                                    />
                                    <span className="truncate">{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </nav>
            </div>

            {/* Bottom Info Card + Mini Profile + Logout Button */}
            <div className="p-4 space-y-2.5">
                <div className="rounded-2xl bg-adelaide-gradient p-4 text-white shadow-md shadow-indigo-500/15">
                    <div className="text-sm font-extrabold tracking-tight">
                        ADELAIDE v1.0
                    </div>
                    <p className="text-[11px] text-white/90 leading-relaxed mt-1">
                        Wireframe Manajemen Talenta Perum Peruri — seluruh data &
                        pop-up bersifat simulasi.
                    </p>
                </div>

                {/* Mini Profile */}
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50/90 border border-slate-200/70">
                    <div className="w-9 h-9 rounded-xl bg-adelaide-gradient text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-2xs">
                        {MINI_PROFILE.initials}
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">
                            {MINI_PROFILE.name}
                        </p>
                        <p className="text-[11px] font-medium text-slate-500 truncate">
                            NP {MINI_PROFILE.np}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50/70 border border-slate-200/80 transition-colors cursor-pointer"
                >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar / Ganti Role</span>
                </button>
            </div>
        </aside>
    );
}