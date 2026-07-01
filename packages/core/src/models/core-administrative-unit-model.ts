import { makeObservable, observable } from "mobx";

export class CoreAdministrativeUnitModel {
    id?: number
    name?: string
    @observable gso_id?: string | number = ""
    district_gso_id?: string
    province_gso_id?: string
    ship_vendors?: ConvertAdministrativeForEachShipingVendor[]
    created_at?: string
    constructor() {
        makeObservable(this)
    }
}

export class ConvertAdministrativeForEachShipingVendor {
    @observable id?: number = undefined
    @observable code?: string = ""
    @observable gso_id?: string = ""
    @observable name_extension?: string[] = []

    constructor() {
        makeObservable(this)
    }
}