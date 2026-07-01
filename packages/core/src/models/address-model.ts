import { makeObservable, observable } from "mobx";
import { SHIPPING_TO_TYPE } from "./create-order-in-contact-model";

export enum TypeAddress {
    OFFICE = "office",
    HOME = "home",
    HOMETOWN = 'hometown'
}

export class AddressModel {
    @observable ref_address_id?: number = undefined
    @observable id?: number = undefined
    @observable lead_id?: number = undefined
    @observable customer_id?: number = undefined
    @observable name?: string = undefined
    @observable phone_number?: string = undefined
    @observable province_gso_id?: string | number = undefined
    @observable province?: string = undefined
    @observable district_gso_id?: string | number = undefined
    @observable district?: string = undefined
    @observable ward_gso_id?: string | number = undefined
    @observable ward?: string = undefined
    @observable address?: string = undefined
    @observable type?: TypeAddress = TypeAddress.HOME
    @observable is_default?: number | 0 | 1 = undefined;
    @observable is_default_meeting?: number | 0 | 1 = undefined;
    @observable is_default_shipping?: number | 0 | 1 = undefined;
    @observable lat?: string = undefined;
    @observable lng?: string = undefined;
    @observable note?: string = undefined;
    @observable created_at?: string = undefined

    constructor() {
        makeObservable(this)
    }

    // fromJson(params) {
    //     this.id = params.id;
    //     this.lead_id = params.lead_id
    //     this.name = params.name
    //     this.phone_number = params.phone_number
    //     this.province_gso_id = params.province_gso_id
    //     this.province = params.province
    //     this.district_gso_id = params.district_gso_id
    //     this.district = params.district
    //     this.ward_gso_id = params.ward_gso_id
    //     this.ward = params.ward
    //     this.address = params.address
    //     this.type = params.type
    //     this.is_default = params.is_default;
    //     this.is_default_meeting = params.is_default_meeting;
    //     this.is_default_shipping = params.is_default_shipping;
    //     this.lat = params.lat;
    //     this.lng = params.lng;
    //     this.note = params.note;
    //     this.created_at = params.created_at;
    // }
}

export class ShippingAddressModel {
    id?: number;
    lead_id?: number;
    customer_id?: number | null;
    name?: string;
    is_default?: number;  // Assuming 0 or 1 as boolean indicator
    company?: string | null;
    province?: string;
    province_gso_id?: string;
    district?: string;
    district_gso_id?: string;
    ward?: string;
    ward_gso_id?: string;
    address?: string;
    phone_number?: string;
    email?: string | null;
    type?: SHIPPING_TO_TYPE  // Based on possible types, adjust as needed
}