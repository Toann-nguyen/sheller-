interface Level {
    level_id: number;
    level_name: string;
    target_mark: number;
    percent_complete: number;
}

interface Time {
    start_date: string;
    end_date: string;
    total_quantity: number;
    levels: Level[];
}

interface Criteria {
    id: number;
    criteria_name: string;
    time: Time[];
}

export interface FollowKPIUserModel {
    user_id: number;
    fullname: string;
    user_code: string;
    criterias: Criteria[];
    level: string;
}

export interface FollowKPIPersonalModel {
    kpi_id: number;
    kpi_name: string;
    users: FollowKPIUserModel[];
}