import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { ROLE_COOKIE_NAME, type UserRole } from "@/lib/rbac";

function parseRole(value?: string): UserRole | null {
    if (value === "ADMIN_HR" || value === "SUPER_ADMIN" || value === "EMPLOYEE") {
        return value;
    }
    return null;
}

async function DashboardShell({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const role = parseRole(cookieStore.get(ROLE_COOKIE_NAME)?.value);

    if (!role) {
        redirect("/login");
    }

    return (
        <div className="h-screen overflow-hidden flex bg-[#F7F9FC] text-slate-900">
            <Sidebar role={role} />
            <main className="flex-1 min-w-0 h-full overflow-y-auto p-6 lg:p-8">
                {children}
            </main>
        </div>
    );
}

function DashboardFallback() {
    return (
        <div className="h-screen overflow-hidden flex bg-[#F7F9FC]">
            <div className="w-64 shrink-0 h-full bg-white border-r border-slate-200/80 animate-pulse" />
            <div className="flex-1 h-full overflow-y-auto p-6 lg:p-8" />
        </div>
    );
}

export default function DashboardLayout({
    children,
} : {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<DashboardFallback />}>
            <DashboardShell>{children}</DashboardShell>
        </Suspense>
    );
}