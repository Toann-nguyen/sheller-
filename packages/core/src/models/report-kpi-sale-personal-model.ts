export class ReportKPISalePersonalModel {
    user_id?: number;
    fullname?: string;
    kpi_level?: LevelKPI;
}

class LevelKPI {
    kpi_id?: number;
    kpi_name?: string;
    level_id?: number;
    level_name?: string;
    percent_time?: number;
    start_date?: string;
    end_date?: string;
    time?: TimeKPI[];
}

class TimeKPI {
    type: number | undefined;
    start_date?: string;
    end_date?: string;
    criterias?: CriterialKPI[];
}

class CriterialKPI {
    id?: number;
    criteria_name?: string;
    target_mark?: number;
    total_quantity?: number;
}