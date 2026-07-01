import { makeObservable, observable } from "mobx";
import moment from "moment";
import { STATUS_TABLE_TRANSITION_STATE } from "../../../models";

class FilterTableLevelTransition {
    @observable start?: moment.Moment = moment().startOf('week')
    @observable end?: moment.Moment = moment().endOf('week');
    @observable type: "created_at" | "assign_date" | "level_transition_date" = "created_at";
    @observable tracker_id?: string = "";
    @observable listing_date_type: "created_at" | "assign_date" = "created_at";
    constructor() {
        makeObservable(this)
    }
}

export class LevelConvertModel {
    level_id!: number
    level_name!: string
    contact_count!: TransitionLevelSate[]
}

export class TransitionLevelSate {
    id!: STATUS_TABLE_TRANSITION_STATE
    count!: number
}

export class LevelTransitionRow {
    date!: string
    level!: LevelConvertModel[]
}

class LeadLevelDetailModel {
    id!: number
    name!: string
    description!: string
    alias!: string
    sort_order!: number // is interger and increased
    lead_level_group_id!: number
    lead_level_parent_id!: number
    is_default!: number
    is_crossing_close_able!: number
    is_able_to_close_deal!: number
    is_order_deposit_able!: number
    is_customer_convert_able!: number
    is_dead_lead!: number
    is_jumped_level!: number
    is_test!: number
    meta_data!: {
        test_success_level: number
        test_not_engaged_level: number
        test_cancel_level: number
        paid_percent: number
    }
    created_at!: string
}

export class DataTableLevelTransition {
    @observable filter: FilterTableLevelTransition = new FilterTableLevelTransition()
    @observable tableheader: any[] = []
    @observable rowData: any[] = [];
    @observable dataGroupTrackers: any[] = [];
    @observable isLoading: boolean = false;
    @observable viewType: number[] = [1, 2, 3]

    constructor() {
        makeObservable(this)
    }
}