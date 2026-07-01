import { makeObservable, observable } from "mobx";
import moment from "moment";
import { ImagesCompanyModel } from "../based/servers";

export class CreateCompanyModel {
    @observable id?: number = undefined
    @observable name?: string = undefined;
    @observable tax_code?: string = undefined;
    @observable email?: string = undefined;
    @observable phone_number?: string = undefined;
    @observable business_description?: string = undefined;
    @observable province?: string = undefined;
    @observable province_gso_id?: string = undefined;
    @observable district?: string = undefined;
    @observable district_gso_id?: string = undefined;
    @observable ward?: string = undefined;
    @observable ward_gso_id?: string = undefined;
    @observable address?: string = undefined;
    @observable url?: string = undefined;
    @observable fax?: string = undefined;
    @observable global_name?: string = undefined;
    @observable short_name?: string = undefined;
    @observable operating_day?: moment.Moment = undefined;
    @observable representative?: string = undefined;
    @observable is_active?: number = undefined;
    @observable is_active_title?: string = undefined;
    @observable position?: string = undefined;
    @observable start_date?: moment.Moment = undefined;
    @observable money_account_id?: number = undefined;
    @observable industry?: string = undefined;
    @observable images?: ImagesCompanyModel[] = [
        new ImagesCompanyModel()
    ];
    @observable image_ids?: any[] = [];
    @observable test?: ICompanyMock = undefined;

    @observable errorName?: string = undefined;
    @observable errorTaxCode?: string = undefined;
    @observable errorEmail?: string = undefined;
    @observable errorPhoneNumber?: string = undefined;
    @observable errorProvince?: string = undefined; 
    constructor() {
        makeObservable(this);
    }
}

interface ICompanyMock {
    id?: number
    name?: string;
    tax_code?: string;
    email?: string;
    phone_number?: string;
    business_description?: string;
    province?: string;
    province_gso_id?: string;
    district?: string;
    district_gso_id?: string;
    ward?: string;
    ward_gso_id?: string;
    address?: string;
    url?: string;
    fax?: string;
    global_name?: string;
    short_name?: string;
    operating_day?: moment.Moment;
    representative?: string;
    is_active: boolean;
    position?: string;
    start_date?: moment.Moment;
    money_account_id?: number;
    industry?: string;
    // image_ids?: any[];
}
