export class MeetupPlanModel {
    id!: number;
    name?: string;
    lead_id?: number;
    customer_id?: number;
    meetup_plan_id?: number;
    assign_to_id!: number;
    assign_to_name!: string;
    phone?: string;
    mail?: string;
    purpose?: string;
    type?: number;
    time_start?: string;
    time_end?: string;
    is_active?: number;
}