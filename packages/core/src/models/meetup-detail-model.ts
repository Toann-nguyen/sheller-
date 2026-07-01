import { makeObservable, observable } from "mobx";
import moment from "moment";
import { TypeAddressMeetup } from ".";


export class AddressType {
    id!: number;
    lead_id!: number;
    customer_id?: number;
    name?: string;
    type?: TypeAddressMeetup;
    note?: string;
    province?: string;
    province_gso_id?: string;
    district?: string;
    district_gso_id?: number;
    ward?: string;
    ward_gso_id?: string;
    address?: string;
    lat?: string;
    lng?: string;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string;
    lastest_update_by_id?: number;
    lastest_update_by_name?: string;
    lastest_update_at?: string;
    deleted_by_id?: number;
    deleted_by_name?: string;
    deleted_at?: string;
    style?: number[];
    price?: number;
    open_time?: string;
    close_time?: string;
    suitable?: number[];
    utilities?: number[];
    phone_number?: string;
    website?: string;
    image_ids?: number[];
    address_name?: string;

}
export class AddressMeetupModel {
    address_name?: string;
    address_type?: TypeAddressMeetup;
    address_specific?: string;
    province?: string;
    province_gso_id?: string;
    district?: string;
    district_gso_id?: number;
    ward?: string;
    ward_gso_id?: string;
    address?: string;
    lat?: string;
    lng?: string;

}
export class MeetupDetailModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable lead_id?: number = undefined;
    @observable customer_id?: number = undefined;
    @observable repeat_type?: number = undefined;
    @observable object_name?: string = undefined;
    @observable object_phone?: string = undefined;
    @observable object_mail?: string = undefined;
    @observable object_address?: string = undefined;
    @observable object_company?: string = undefined;
    @observable object_created_at?: string = undefined;
    @observable meetup_plan_id?: number = undefined;
    @observable assign_to_id?: number = undefined;
    @observable assign_to_name?: string = undefined;
    @observable phone?: string = undefined;
    @observable mail?: string = undefined;
    @observable purpose?: string = undefined;
    @observable type?: number = undefined;
    @observable time_start?: string = undefined;
    @observable time_end?: string = undefined;
    @observable is_active?: number = undefined;
    @observable type_meetup?: number = 1;
    @observable list_address?: AddressType[] = [];
    @observable address_meetup?: AddressMeetupModel = new AddressMeetupModel();
    @observable date: moment.Moment = moment();
    @observable startTime: moment.Moment = moment();
    @observable endTime: moment.Moment = moment();
    @observable created_at: moment.Moment = moment();
    @observable err_time?: boolean = false;
    @observable err_address?: boolean = false;
    @observable status?: boolean = false;
    @observable isShowListAddress?: boolean = false


    constructor() {
        makeObservable(this);
    }
}