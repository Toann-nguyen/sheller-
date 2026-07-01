import { makeObservable, observable } from "mobx";

export class PermissionsType {
    @observable group_name?: string = undefined;
    @observable group_code?: string = undefined;
    @observable isChecked?: boolean = false;
    @observable data?: PermissionsItemType[] = []
    constructor() {
        makeObservable(this)
    }
}
export class PermissionsItemType {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable alias?: string = undefined;
    @observable short_alias?: string[] = [];
    @observable isChecked?: boolean = false;
    constructor() {
        makeObservable(this)
    }
}