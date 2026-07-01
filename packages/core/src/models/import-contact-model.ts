import { makeObservable, observable } from "mobx";

export class ImportContactModel {
    @observable data?: any[] = [];
    @observable dataHeader?: string[] = [];
    @observable dataFirstRow?: any[] = [];
    @observable dataCheck?: boolean[] = [true, true, false, false];
    @observable dataMerge: { key?: string, value?: string }[] = [];
    @observable file?: File = undefined;

    constructor() {
        makeObservable(this)
    }
}

