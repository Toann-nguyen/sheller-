import { makeObservable, observable } from "mobx";

export class RFIDModel {
    @observable id?: string = undefined;
    @observable tag_id?: string = undefined;
    @observable rssi?: string = undefined;
    @observable status?: RFIDStatus = undefined;
    @observable factory?: string = undefined;
    @observable hex_data?: string = undefined;
    @observable count: number = 0;
    @observable rfid_reader_id?: string = undefined;
    @observable is_revoke?: number = 0;
    @observable isSelect?: boolean = false;
    @observable quality?: string = "";
    constructor() {
        makeObservable(this);
    }
}

export enum RFIDStatus {
    STATUS_NEW = 1,
    STATUS_USING = 2,
    STATUS_EXPORT_WAREHOUSES = 3,
}

export const dataRFIDStatus = [
    {
        id: RFIDStatus.STATUS_NEW,
        name: "unused"
    },
    {
        id: RFIDStatus.STATUS_USING,
        name: "using"
    },
    {
        id: RFIDStatus.STATUS_EXPORT_WAREHOUSES,
        name: "export_warehouse"
    }
]