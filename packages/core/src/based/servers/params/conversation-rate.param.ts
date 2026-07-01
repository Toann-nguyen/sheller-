import { makeObservable, observable } from "mobx";
import moment from "moment";
import { IUser } from "../../../models";

class FilterConversitionRate {
    @observable start?: moment.Moment = moment().startOf('week')
    @observable end?: moment.Moment = moment().endOf('week');
    @observable type: "created_at" | "assign_date" | "level_transition_date" = "created_at";
    @observable tracker_id?: string = "";
    @observable sources: any[] = [];
    @observable source?: string = undefined;
    @observable users: IUser[] = [];
    @observable user_id?: string = undefined;
    @observable listing_date_type: "created_at" | "assign_date" = "created_at";
    constructor() {
        makeObservable(this)
    }
}
export class DataConversitionRateReport {
    @observable filter: FilterConversitionRate = new FilterConversitionRate()
    @observable tableheader: any[] = []
    @observable rowData: any[] = [];
    @observable dataGroupTrackers: any[] = [];
    @observable isLoading: boolean = false;
    @observable viewType: any[] = [3, 7, 14]

    constructor() {
        makeObservable(this)
    }
}