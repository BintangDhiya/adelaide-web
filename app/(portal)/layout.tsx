import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AppSidebar } from "@/components/layout/sidebar";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { ROLE_COOKIE_NAME, type UserRole } from "@/lib/rbac";

function parseRole(value?: string): UserRole | null {
    if (value === "ADMIN_HR" || value === "SUPER_ADMIN" || value === "EMPLOYEE") {
        return value;
    }
    return null;
}

async function PortalShell({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const role = parseRole(cookieStore.get(ROLE_COOKIE_NAME)?.value);

    if (!role) {
        redirect("/login");
    }

    return (
        <SidebarProvider className="h-svh overflow-hidden bg-slate-50 text-slate-900">
            <AppSidebar role={role} />
            <SidebarInset className="flex flex-col h-full overflow-hidden bg-slate-50">
                <header className="flex h-12 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-4">
                    <SidebarTrigger className="-ml-1 text-slate-600 hover:text-slate-900 cursor-pointer" />
                    <span className="text-xs text-slate-400">|</span>
                    <span className="text-xs font-medium text-slate-600">
            Sistem Manajemen Talenta &amp; Pengembangan
          </span>
                </header>
                <main className="flex-1 min-w-0 overflow-y-auto p-6 lg:p-8">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}

function PortalFallback() {
    return (
        <div className="h-svh overflow-hidden flex bg-slate-50">
            <div className="w-64 shrink-0 h-full bg-white border-r border-slate-200 animate-pulse" />
            <div className="flex-1 h-full overflow-y-auto p-6 lg:p-8" />
        </div>
    );
}

export default function PortalLayout({
                                         children,
                                     }: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<PortalFallback />}>
            <PortalShell>{children}</PortalShell>
        </Suspense>
    );
}