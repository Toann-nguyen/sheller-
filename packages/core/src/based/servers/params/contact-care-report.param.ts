export class ContactCareReportByCallCountModel {
    report_date!: string;
    total_duration_minutes!: number;
    answered_calls!: number;
    unanswered_calls!: number;
    error_calls!: number;
    total_calls!: number;
}

export type UserInContactCareCharModel = {
    user_id: number
    fullname: string
    total_leads: number
}

export class ContactCareReportByLeadCountModel {
    report_date!: string
    total!: number
    users: UserInContactCareCharModel[] = []
}

export enum CONTACT_CARE_CHART_VIEWMODE_TYPE {
    CALL_COUNT = "call_count",
    LEAD_COUNT = "lead_count"
}
