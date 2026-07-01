import { makeObservable, observable } from "mobx";

export class NoteModel {
    @observable id?: number = undefined;
    @observable title?: string = undefined;
    @observable content?: string = '';
    @observable object_type?: number = OBJECT_TYPE_NOTE.CUSTOMER;
    @observable object_id?: number = undefined;
    @observable object_type_label?: string = undefined;
    @observable lastest_update_at?: string = undefined;
    @observable errTitle?: string = undefined;
    constructor() {
        makeObservable(this)
    }
}

export enum OBJECT_TYPE_NOTE {
    LEAD = 1,
    CUSTOMER = 2
}
