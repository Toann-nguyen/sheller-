import { IUser } from "./user-model";

export class AllocateKPIModel extends IUser {
    created_at?: string;
    group_id?: string;
    approval_permissions?: any;
    kpi?: {
        kpi_sale_id?: number;
        name?: string;
        revenue_target?: number
        start_date?: string;
    };
    level?: {
        level_id?: number;
        level_name?: string;
        start_date?: string;
    };
    group_kpi?: {
        group_kpi_id?: number;
        revenue?: number;
    };
    join_date?: string;
    official_date?: string;
    user_code?: string;
    count_contact_assign?: number
    count_customer_assign?: number
    count_revenue?: number
}