interface Criteria {
    id: number;
    criteria_name: string;
    proportion: number;
    target_mark: number;
    total_quantity: number;
}

interface Time {
    start_date: string;
    end_date: string;
    criterias: Criteria[];
}


export class ReportKPISaleGroupModel {
    group_id?: number;
    group_name?: string;
    user_id?: number;
    fullname?: string;
    times?: Time[];
    id?: number;
    name?: string;
    start_date?: string;
    end_date?: string;
    percent_time?: number;
}