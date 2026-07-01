import { makeObservable, observable } from "mobx";

export class LevelKPIModel {
    @observable listLevels: Array<LevelKPIDetailModel> = [];
    @observable targetRevenues: { id: number, target_mark: string }[] = [];
    constructor() {
        makeObservable(this)
    }
}

export class LevelKPIDetailModel {
    @observable id?: number = undefined;
    @observable level_name?: string = undefined;
    @observable target_mark_id?: number = undefined;
    @observable commission?: number = undefined;
    @observable criteria_commission: { target_mark_id: number, commission: number, id?: number, level_id?: number }[] = [];
    constructor() {
        makeObservable(this)
    }
}