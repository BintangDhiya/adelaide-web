export type TnaProgramType = "Sertifikasi" | "Non Sertifikasi";

export type TnaDeliveryMode = "Online" | "Offline" | "—";

export interface TnaProgramItem {
    id: string;
    code: string;
    name: string;
    matrix: string;
    type: TnaProgramType;
    month: string;
    mode: TnaDeliveryMode;
    pic: string;
    plannedParticipants: number | null;
    notes: string;
    hps: number | null;
    totalCost: number | null;
}

export interface TnaProgramFormValues {
    code: string;
    name: string;
    matrix: string;
    type: TnaProgramType;
    month: string;
    mode: TnaDeliveryMode;
    pic: string;
    plannedParticipants: string;
    notes: string;
    hps: string;
    totalCost: string;
}