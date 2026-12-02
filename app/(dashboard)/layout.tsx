import { Sidebar } from "@/components/layout/sidebar";

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex bg-[#F7F9FC] text-slate-900">
            <Sidebar />
            <main className="flex-1 min-w-0 p-6 lg:p-8">{children}</main>
        </div>
    );
}