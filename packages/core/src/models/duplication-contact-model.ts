

// public const LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKING = 1;

import { makeObservable, observable } from "mobx";
import { ContactModel } from "./contact-model";

//     public const LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED = 2;

//     public const LEAD_IMPORT_HISTORY_STATUS_IMPORTING = 3;

//     public const LEAD_IMPORT_HISTORY_STATUS_IMPORTED = 4;

//     public const LEAD_IMPORT_HISTORY_STATUS_ERROR = 5;
export enum STATUS_HISTORIES_CONTACT {
    LEAD_IMPORT_HISTORY_STATUS_ALL = 0,
    LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKING = 1,// đang lọc trùng
    LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED = 2,// hoàn thành
    LEAD_IMPORT_HISTORY_STATUS_IMPORTING = 3, // chờ xử lí
    LEAD_IMPORT_HISTORY_STATUS_IMPORTED = 4,// hoàn thành
    LEAD_IMPORT_HISTORY_STATUS_ERROR = 5,//dư liệu lỗi
    LEAD_IMPORT_HISTORY_STATUS_NOT_RESPONE = 6//dư liệu lỗi
}
export class DuplicationContactModel {
    id?: number;
    status?: STATUS_HISTORIES_CONTACT;
    lead_name?: string;
    imported_by_id?: number | string
    imported_by_name?: string
    imported_at?: string
    error_message?: string
    duplication_leads?: DuplicationLeadsType[]
}
export class DuplicationLeadsType {
    old?: ExtendContactModel[]
    new?: ExtendContactModel
}
export class ExtendContactModel extends ContactModel {
    @observable lastest_update_at?: string

    constructor() {
        super();
        makeObservable(this)
    }
}
export enum ACTION_HANDLE_DATA {
    HANDLE_DUPLICATION_OPTION_OVERRIDE_AND_UPDATE = 1,
    HANDLE_DUPLICATION_OPTION_OVERRIDE = 2,
    HANDLE_DUPLICATION_OPTION_IGNORE = 3,
    HANDLE_DUPLICATION_OPTION_ADD_AS_NEW = 4,

}