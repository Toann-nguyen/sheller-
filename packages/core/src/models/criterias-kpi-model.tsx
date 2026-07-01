import { makeObservable, observable } from "mobx";

export class CriteriaKPIModel {
    @observable id?: number = undefined;
    @observable criteria_name?: string = undefined;
    @observable criteria_levels: {
        level_id?: number,
        level_name?: string,
        target_mark?: number,
        commission?: number,
    }[] = [];

    constructor() {
        makeObservable(this);
    }
}