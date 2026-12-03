import { TalentSummaryDashboard } from "@/components/dashboard/talent-summary-dashboard";

export default function AdminDashboardPage() {
    return (
        <TalentSummaryDashboard
            screenLabel="SCREEN – ADMIN"
            pageTitle="Dashboard Admin"
            roleBadge="Akses penuh"
            roleBadgeClassName="bg-indigo-50 text-indigo-600"
        />
    );
}