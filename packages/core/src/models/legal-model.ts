import { makeObservable, observable } from "mobx"
import { Moment } from "moment"
import { COMPANIES_STATUS } from "./company-model"

export class LegalModel {
    @observable id?: number = undefined
    @observable image_ids?: number = undefined
    @observable name?: string = undefined
    @observable global_name?: string = undefined
    @observable short_name?: string = undefined
    @observable tax_code?: string = undefined
    @observable address?: string = undefined
    @observable representative?: string = undefined;
    @observable phone_number?: string = undefined
    @observable operating_day?: Moment = undefined;
    @observable managed_by?: string = undefined
    @observable type?: string = undefined

    @observable email?: string = undefined
    @observable business_description?: string = undefined
    @observable web_site?: string = undefined
    @observable fax?: string = undefined
    @observable is_active?: COMPANIES_STATUS = COMPANIES_STATUS.ACTIVE
    @observable is_active_title?: string = undefined
    @observable start_date?: Moment = undefined;

    @observable province?: string = undefined
    @observable province_gso_id?: number = undefined
    @observable district?: string = undefined
    @observable district_gso_id?: number = undefined
    @observable ward?: string = undefined
    @observable ward_gso_id?: number = undefined
    @observable position?: string = undefined

    @observable errorName?: string = undefined;
    @observable errorGlobalName?: string = undefined;
    @observable errorTaxCode?: string = undefined;
    @observable errorEmail?: string = undefined;
    @observable errorPhoneNumber?: string = undefined;
    @observable errorProvince?: string = undefined;
    
    constructor() {
        makeObservable(this)
    }
}

export class ImagesLegalModel {
    // @observable image?: File = undefined;
    @observable image_link?: string = undefined;
    @observable id?: number = undefined;
    @observable id_mapping?: string = undefined;
    
    constructor() {
        makeObservable(this)
    }
}