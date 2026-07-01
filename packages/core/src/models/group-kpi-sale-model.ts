import { makeObservable, observable } from "mobx";
import { OptionKPIModel } from "./option-kpi-model";

export class GroupKPISaleModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable kpi_sale_id?: string = undefined;
    @observable description?: string = undefined;
    @observable kpi_sale?: OptionKPIModel;
    @observable created_at?: string;
    @observable updated_at?: string;
    @observable leader?: string;
    @observable revenue?: number;
    @observable target_mark?: number;
    constructor() {
        makeObservable(this)
    }
}


export class GroupKPIWithFollowModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable kpis?: KpiOfGroupFollowModel[] = [];
    constructor() {
        makeObservable(this)
    }
}


export class KpiOfGroupFollowModel {
    id?: number = undefined;
    name?: string = undefined;
    start_date?: string = undefined;
    end_date?: string = undefined;
    time?: TimeKpiModel[] = [];

}

class TimeKpiModel {
    start_date?: string = undefined;
    end_date?: string = undefined;
    reveneu?: {
        target_mark?: number;
        total_quantity?: number;
        percent_complete?: number;
    }[] = [];
}