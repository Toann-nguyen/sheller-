import { makeObservable, observable } from "mobx";
export class ContactJobModel {
    @observable id?: number = undefined
    @observable type?: number = 2 // 2: company, 1: personal
    @observable lead_id?: number = undefined
    @observable company_id?: number = undefined
    @observable company_name?: string = undefined
    @observable tax_code?: string = undefined
    @observable email?: string = undefined
    @observable phone_number?: string = undefined
    @observable business_description?: string = undefined
    @observable province?: string = undefined
    @observable province_gso_id?: number = undefined
    @observable district?: string = undefined
    @observable district_gso_id?: number = undefined
    @observable ward?: string = undefined
    @observable ward_gso_id?: number = undefined
    @observable address?: string = undefined
    @observable is_working?: number = undefined
    @observable position?: string = undefined
    @observable start_work?: string = undefined
    @observable end_work?: string = undefined
    @observable is_default?: number = undefined
    constructor() {
        makeObservable(this)
    }
}

export enum CONTACT_JOB_TYPE {
    PERSONAL = 1,
    COMPANY = 2
}
