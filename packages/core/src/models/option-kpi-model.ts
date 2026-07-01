import { makeObservable, observable } from "mobx";
import moment from "moment";

export class OptionKPIModel {
    id?: number;
    name?: string;
    status?: StatusOptionKPI;
    type?: TypeOptionKPI;
    frequency?: FrequencyType;
    start_day?: string;
    end_day?: string;
    start_date?: string;
    end_date?: string;
    start_type?: number;
    end_type?: number;
    descriptions?: string = undefined;
    created_at?: string;
    created_by_name?: string;
    criterias?: CriteriaModel[];
}

export class CriteriaModel {
    @observable id?: number = undefined;
    @observable criteria_name?: string = undefined;
    @observable proportion?: number = undefined;
    @observable target_mark?: number = undefined;
    @observable criteria_levels:
        {
            level_name: string,
            level_id: number,
            target_mark: number,
        }[] = []

    constructor() {
        makeObservable(this)
    }
}

export class CreateOptionKPIModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable status?: StatusOptionKPI = StatusOptionKPI.USING;
    @observable type?: TypeOptionKPI = TypeOptionKPI.PERSONAL;
    @observable frequency?: FrequencyType = FrequencyType.MONTHLY;
    @observable frequencyStartType?: FrequencyOptionKPIType = FrequencyOptionKPIType.FIRST;
    @observable frequencyEndType?: FrequencyOptionKPIType = FrequencyOptionKPIType.LAST;
    @observable start_date?: moment.Moment = moment().startOf('month');
    @observable end_date?: moment.Moment = moment().endOf('month');
    @observable frequencyStart?: WEEKLY_TYPE = WEEKLY_TYPE.MONDAY;
    @observable frequencyEnd?: WEEKLY_TYPE = WEEKLY_TYPE.TUESDAY;
    @observable description?: string = undefined;
    @observable criterias: CriteriaModel[] = [];
    @observable isCheckValidate?: boolean = false;

    constructor() {
        makeObservable(this)
    }
}

export enum WEEKLY_TYPE {
    MONDAY = 'monday',
    TUESDAY = 'tuesday',
    WEDNESDAY = 'wednesday',
    THURSDAY = 'thursday',
    FRIDAY = 'friday',
    SATURDAY = 'saturday',
    SUNDAY = 'sunday'

}

export enum FrequencyType {
    WEEKLY = 1,
    MONTHLY = 2,
    QUARTERLY = 3,
    YEARLY = 4
}

export enum TypeOptionKPI {
    PERSONAL = 1,
    GROUP = 2,
}

export enum StatusOptionKPI {
    USING = 1,
    STOP = 0
}

export enum FrequencyOptionKPIType {
    FIRST = 'first',
    LAST = 'last',
    MORE = "more"
}

export let dataTypeOptionKPI = [
    { label: 'kpi_personal', value: TypeOptionKPI.PERSONAL },
    { label: 'kpi_group', value: TypeOptionKPI.GROUP }
]

export let dataStatusOptionKPI = [
    { label: 'using', value: StatusOptionKPI.USING },
    { label: 'stop', value: StatusOptionKPI.STOP }
]

export let dataFrequencyOptionKPI = [
    { label: 'weekly', value: FrequencyType.WEEKLY },
    { label: 'monthly', value: FrequencyType.MONTHLY },
    { label: 'quarterly', value: FrequencyType.QUARTERLY },
    { label: 'yearly', value: FrequencyType.YEARLY }
]

export let dataFrequencyOptionKPIMonth = [
    { label: "first_day_in_month", value: FrequencyOptionKPIType.FIRST },
    { label: "last_day_in_month", value: FrequencyOptionKPIType.LAST },
    { label: "exact_date", value: FrequencyOptionKPIType.MORE },
]

export let dataFrequencyOptionKPIQuarter = [
    { label: "first_month_in_quarter", value: FrequencyOptionKPIType.FIRST },
    { label: "last_month_in_quarter", value: FrequencyOptionKPIType.LAST },
    { label: "exact_date", value: FrequencyOptionKPIType.MORE },
]

export let dataFrequencyOptionKPIYear = [
    { label: "first_day_in_year", value: FrequencyOptionKPIType.FIRST },
    { label: "last_day_in_year", value: FrequencyOptionKPIType.LAST },
    { label: "exact_date", value: FrequencyOptionKPIType.MORE },
]

export let dataFrequencyOptionKPIForWeekly = [
    { label: 'monday', value: WEEKLY_TYPE.MONDAY },
    { label: 'tuesday', value: WEEKLY_TYPE.TUESDAY },
    { label: 'wednesday', value: WEEKLY_TYPE.WEDNESDAY },
    { label: 'thursday', value: WEEKLY_TYPE.THURSDAY },
    { label: 'friday', value: WEEKLY_TYPE.FRIDAY },
    { label: 'saturday', value: WEEKLY_TYPE.SATURDAY },
    { label: 'sunday', value: WEEKLY_TYPE.SUNDAY }
]