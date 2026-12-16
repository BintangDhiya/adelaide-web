export interface OrgNodeItem {
    id: string;
    title: string;
    variant: "root" | "directorate" | "unit" | "support";
    relatedPositions?: string[];
}

export interface OrgColumnGroup {
    id: string;
    directorate: OrgNodeItem;
    units: OrgNodeItem[];
}

export interface OrganizationChartData {
    rootNodes: OrgNodeItem[];
    expertNode: OrgNodeItem;
    columns: OrgColumnGroup[];
    sideColumnUnits: OrgNodeItem[];
}