import { makeObservable, observable } from "mobx";
import moment from "moment";
import { IUser, IWarehouseAddress, RFIDModel } from "../../../models";

export class RollbackRFIDModel {
    @observable id?: number = undefined;
    @observable step?: RollbackRFIDStep = RollbackRFIDStep.ADD;
    @observable code?: string = undefined;
    @observable warehouse?: IWarehouseAddress = undefined;
    @observable storekeeper?: IUser = undefined;
    @observable created_by_id?: string = undefined;
    @observable created_by_name?: string = undefined;
    @observable created_at?: string = undefined;
    @observable revoke_date?: string = moment().format("YYYY/MM/DD");;
    @observable tag_revoke?: IUser = undefined;
    @observable submitter?: IUser = undefined;
    @observable submitter_date?: string = moment().format("YYYY/MM/DD");
    @observable status?: RollbackStatus = RollbackStatus.NEW;
    @observable reason?: string = "";
    @observable tagsCheck?: any[] = [];
    @observable rfid_reader_id?: string = undefined;
    @observable isScanning?: boolean = false;
    @observable dataTags: RFIDModel[] = [];
    constructor() {
        makeObservable(this);
    }
}

export class RollbackRFIDItemModel {
    @observable id?: string = undefined;
    @observable isSelect?: boolean = false;
    @observable tag_id?: string = undefined;
    @observable is_revoke?: number = 0;
    @observable quality?: string = "";
    @observable rfid_allocation_date?: string = "";
    @observable rfid_allocation_code?: string = "";
    @observable rfid_import_code?: string = "";
    @observable rfid_import_date?: string = "";
    constructor() {
        makeObservable(this);
    }
}

export enum RollbackOption {
    RFID = 1,
    PRODUCT = 2,
}

export enum RollbackOptionType {
    SAME = 1,
    CUSTOM = 2,
}

export enum RollbackRFIDStep {
    ADD = 1,
    CHECK = 2,
    SUCCESS = 3
}

export enum RollbackStatus {
    NEW = 1,
    INPROGESS = 2,
    COMPLETED = 3,
    CANCEL = 4,
    DRAFT = 5,
}