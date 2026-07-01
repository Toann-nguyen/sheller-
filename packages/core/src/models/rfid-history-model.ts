import { makeObservable, observable } from "mobx";

export class RFIDHistoryAddModel {
    @observable id?: string = undefined;
    @observable code?: string = undefined;
    @observable warehouse_id?: string = undefined;
    @observable warehouse_name?: string = undefined;
    @observable description?: string = undefined;
    @observable rfid_template_id?: string = undefined;
    @observable height?: string = undefined;
    @observable long?: string = undefined;
    @observable width?: string = undefined;
    @observable material?: string = undefined;
    @observable tag_type?: string = undefined;
    @observable tag?: string = undefined;
    @observable image_id?: string = undefined;
    @observable created_by_id?: string = undefined;
    @observable created_by_name?: string = undefined;
    @observable created_at?: string = undefined;
    @observable status?: RFIDHistoryStatus = undefined;
    @observable tag_infos?: any[] = [];
    constructor() {
        makeObservable(this);
    }
}

export enum RFIDHistoryStatus {
    STATUS_NEW = 1,
    STATUS_IN_PROGRESS = 2,
    STATUS_COMPLETED = 3,
    STATUS_CANCELED = 4,
    STATUS_DARFT = 5,
}