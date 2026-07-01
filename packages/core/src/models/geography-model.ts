import { makeObservable, observable } from "mobx"

export enum ADD_GEOGRAPHY_OPTION {
    NATION = 1,
    PROVINCE = 2,
    DISTRICT = 3,
    WARD = 4,
}

export class AdministrativeUnit {
    @observable id?: number = undefined
    @observable parentId?: number = 0
    @observable activeId?: number | string = undefined
    @observable province_gso_id?: string = undefined
    @observable province_name?: string = undefined
    @observable district_gso_id?: string = undefined
    @observable district_name?: string = undefined
    @observable ward_gso_id?: string = undefined
    @observable ward_name?: string = undefined
    @observable isCheck?: boolean = false;
    @observable toggle?: boolean = false;
    @observable country_code?: string = undefined
    @observable country_name?: string = ""
    @observable currency_name?: string = ""
    @observable currency_acranym?: string = ""
    @observable time_zone: { id: number, name: string }[] = []
    @observable zip_code?: string = ""
    @observable image_id: number[] = []
    @observable type?: "nation" | "province" | "district" | "ward" | "emty" = undefined

    constructor() {
        makeObservable(this)
    }
}