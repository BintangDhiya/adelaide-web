"use client";

import Image from "next/image";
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
    ChevronsUpDown,
    ShieldCheck,
    Gauge,
    type LucideIcon,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ROLE_COOKIE_NAME, type UserRole } from "@/lib/rbac";

interface NavItem {
    label: string;
    href: string;
    icon: LucideIcon;
}

interface RoleNavigationConfig {
    roleLabel: string;
    groupLabel: string;
    items: NavItem[];
}

const ROLE_NAVIGATION: Record<UserRole, RoleNavigationConfig> = {
    ADMIN_HR: {
        roleLabel: "Admin / HR",
        groupLabel: "Menu Admin / HR",
        items: [
            { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
            { label: "Struktur Organisasi", href: "/struktur-organisasi", icon: Network },
            { label: "Job Profile", href: "/job-profile", icon: FileSpreadsheet },
            { label: "Direktori Karyawan", href: "/direktori-karyawan", icon: Users },
            { label: "Direktori Kompetensi", href: "/kompetensi", icon: Monitor },
            { label: "TNA", href: "/tna", icon: Target },
            { label: "Skema Sertifikasi", href: "/sertifikasi", icon: Award },
            { label: "Job Fit", href: "/job-fit", icon: Gauge },
        ],
    },
    SUPER_ADMIN: {
        roleLabel: "Super Admin",
        groupLabel: "Menu Super Admin",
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
        roleLabel: "Pegawai",
        groupLabel: "Menu Pegawai",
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

const CURRENT_USER = {
    initials: "RS",
    name: "Rian Saputra",
    np: "08812",
};

interface AppSidebarProps {
    role?: UserRole;
}

export function AppSidebar({ role = "ADMIN_HR" }: AppSidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const config = ROLE_NAVIGATION[role];

    const handleLogout = () => {
        document.cookie = `${ROLE_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
        router.push("/login");
        router.refresh();
    };

    return (
        <Sidebar
            collapsible="icon"
            className="border-r border-slate-200 bg-white text-slate-900"
        >
            {/* Top Brand Header: ADELAIDE + Logo Peruri */}
            <SidebarHeader className="border-b border-slate-100">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            render={<Link href={config.items[0]?.href ?? "/dashboard"} />}
                            className="hover:bg-slate-50 data-[state=open]:bg-slate-50"
                        >
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white overflow-hidden">
                                <Image
                                    src="/logo.png"
                                    alt="Logo Peruri"
                                    width={28}
                                    height={28}
                                    className="object-contain"
                                />
                            </div>
                            <div className="grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-semibold tracking-tight text-slate-900">
                  ADELAIDE
                </span>
                                <span className="truncate text-[11px] text-slate-500">
                  Perum Peruri
                </span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* Main Role Navigation */}
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className="text-xs font-medium text-slate-400">
                        {config.groupLabel}
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-0.5">
                            {config.items.map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname === item.href;

                                return (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            isActive={isActive}
                                            tooltip={item.label}
                                            render={<Link href={item.href} />}
                                            className={
                                                isActive
                                                    ? "bg-slate-100 text-slate-900 font-medium"
                                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                            }
                                        >
                                            <Icon className="size-4 shrink-0" />
                                            <span>{item.label}</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            {/* Bottom Mini Profile + Flyout Dropdown */}
            <SidebarFooter className="border-t border-slate-100 p-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <SidebarMenuButton
                                        size="lg"
                                        className="rounded-lg hover:bg-slate-100/80 data-[state=open]:bg-slate-100 cursor-pointer"
                                    />
                                }
                            >
                                <Avatar className="size-8 rounded-lg border border-slate-200 bg-slate-100">
                                    <AvatarFallback className="rounded-lg bg-slate-100 text-xs font-semibold text-slate-800 tabular-nums">
                                        {CURRENT_USER.initials}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate text-xs font-semibold text-slate-900">
                    {CURRENT_USER.name}
                  </span>
                                    <span className="truncate text-[11px] text-slate-500 tabular-nums">
                    {config.roleLabel} &middot; NP {CURRENT_USER.np}
                  </span>
                                </div>
                                <ChevronsUpDown className="ml-auto size-4 text-slate-400" />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                                side="right"
                                align="end"
                                sideOffset={8}
                                className="w-56 rounded-lg border-slate-200 bg-white p-1 shadow-md"
                            >
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel className="p-0 font-normal">
                                        <div className="flex items-center gap-2.5 text-left">
                                            <Avatar className="size-8 rounded-lg border border-slate-200 bg-slate-100">
                                                <AvatarFallback className="rounded-lg bg-slate-100 text-xs font-semibold text-slate-800 tabular-nums">
                                                    {CURRENT_USER.initials}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="grid flex-1 text-left leading-tight">
                        <span className="truncate text-xs font-semibold text-slate-900">
                          {CURRENT_USER.name}
                        </span>
                                                <span className="truncate text-[11px] text-slate-500 tabular-nums">
                          {config.roleLabel} &middot; NP {CURRENT_USER.np}
                        </span>
                                            </div>
                                        </div>
                                    </DropdownMenuLabel>
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                <DropdownMenuGroup>
                                    {role === "EMPLOYEE" && (
                                        <DropdownMenuItem
                                            onClick={() => router.push("/employee/profil")}
                                            className="text-xs text-slate-700 cursor-pointer"
                                        >
                                            <User className="size-3.5 mr-2 text-slate-500" />
                                            <span>Profil Saya</span>
                                        </DropdownMenuItem>
                                    )}
                                    <DropdownMenuItem
                                        disabled
                                        className="text-xs text-slate-500 tabular-nums"
                                    >
                                        <ShieldCheck className="size-3.5 mr-2 text-slate-400" />
                                        <span>Peran: {config.roleLabel}</span>
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={handleLogout}
                                    className="text-xs cursor-pointer"
                                >
                                    <LogOut className="size-3.5 mr-2" />
                                    <span>Keluar / Ganti Role</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}