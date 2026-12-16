import type { OrganizationChartData } from "@/types/organization-structure";

export const FOCUS_POSITION_OPTIONS: string[] = [
    "Kepala Divisi Teknik dan Jaminan Keandalan",
    "Kepala Departemen Perencanaan Produksi",
    "Kepala Seksi Pengendalian Mutu",
    "Ahli Muda Teknik Produksi",
];

export const POSITION_TARGET_UNIT_MAP: Record<string, string> = {
    "Kepala Divisi Teknik dan Jaminan Keandalan": "unit-teknik-keandalan",
    "Kepala Departemen Perencanaan Produksi": "unit-riset-pengembangan",
    "Kepala Seksi Pengendalian Mutu": "unit-teknik-keandalan",
    "Ahli Muda Teknik Produksi": "unit-sbu-high-security",
};

export const ORGANIZATION_CHART_DATA: OrganizationChartData = {
    rootNodes: [
        {
            id: "root-dirut",
            title: "Direktorat Utama",
            variant: "root",
        },
        {
            id: "root-dewas",
            title: "Dewan Pengawas",
            variant: "root",
        },
    ],
    expertNode: {
        id: "sme-node",
        title: "Subject Matter Experts",
        variant: "support",
    },
    columns: [
        {
            id: "col-digital",
            directorate: {
                id: "dir-digital",
                title: "Direktorat Digital Business",
                variant: "directorate",
            },
            units: [
                {
                    id: "unit-sbu-digital",
                    title: "Strategic Business Unit Digital & Certificate Authority",
                    variant: "unit",
                },
                {
                    id: "unit-gov-planning",
                    title: "Government Digital Planning & Architecture Division",
                    variant: "unit",
                },
                {
                    id: "unit-gov-solution",
                    title: "Government Digital Solution & Service Division",
                    variant: "unit",
                },
            ],
        },
        {
            id: "col-css",
            directorate: {
                id: "dir-css",
                title: "Direktorat Currency & Security Solution",
                variant: "directorate",
            },
            units: [
                {
                    id: "unit-teknik-keandalan",
                    title: "Divisi Teknik dan Jaminan Keandalan",
                    variant: "unit",
                },
                {
                    id: "unit-sbu-currency",
                    title: "Strategic Business Unit Currency Solution",
                    variant: "unit",
                },
                {
                    id: "unit-sbu-high-security",
                    title: "Strategic Business Unit High Security Solution",
                    variant: "unit",
                },
                {
                    id: "unit-riset-pengembangan",
                    title: "Divisi Riset dan Pengembangan",
                    variant: "unit",
                },
            ],
        },
        {
            id: "col-sdm-ti",
            directorate: {
                id: "dir-sdm-ti",
                title: "Direktorat SDM, Teknologi dan Informasi",
                variant: "directorate",
            },
            units: [
                {
                    id: "unit-pengadaan-fasilitas",
                    title: "Divisi Pengadaan dan Fasilitas Umum",
                    variant: "unit",
                },
                {
                    id: "unit-sdm",
                    title: "Divisi Sumber Daya Manusia",
                    variant: "unit",
                },
                {
                    id: "unit-k3-lingkungan",
                    title: "Divisi Pengamanan, K3 dan Lingkungan",
                    variant: "unit",
                },
                {
                    id: "unit-ti",
                    title: "Divisi Teknologi dan Informasi",
                    variant: "unit",
                },
            ],
        },
        {
            id: "col-keuangan-risiko",
            directorate: {
                id: "dir-keuangan-risiko",
                title: "Direktorat Keuangan dan Manajemen Risiko",
                variant: "directorate",
            },
            units: [
                {
                    id: "unit-keuangan-strategis",
                    title: "Divisi Keuangan Strategis",
                    variant: "unit",
                },
                {
                    id: "unit-keuangan-operasional",
                    title: "Divisi Keuangan Operasional",
                    variant: "unit",
                },
                {
                    id: "unit-manajemen-risiko",
                    title: "Divisi Manajemen Risiko",
                    variant: "unit",
                },
            ],
        },
    ],
    sideColumnUnits: [
        {
            id: "side-perencanaan-strategis",
            title: "Divisi Perencanaan Strategis dan Portofolio Bisnis",
            variant: "unit",
        },
        {
            id: "side-sekretariat",
            title: "Sekretariat Perusahaan",
            variant: "unit",
        },
        {
            id: "side-spi",
            title: "Satuan Pengawas Intern",
            variant: "unit",
        },
    ],
};