import { makeObservable, observable } from "mobx";

export class VendorModel {
    id!: number;
    district?: string;
    ward?: string;
    name!: string;
    is_active?: number;
    phone_number?: string;
    email?: string;
    description?: string;
    address?: string;
    city?: string;
    province?: string;
    country?: string;
    zipcode?: string;
    fax?: string;
    logo?: string;
    url?: string;
    contact_name?: string;
    created_at?: string;
    image_ids?: number[]
}

export class VendorDetailModel {
    @observable id!: number;
    @observable name!: string;
    @observable is_active: VENDOR_STATUS = VENDOR_STATUS.STATUS_ACTIVE;
    @observable province?: string;
    @observable province_gso_id?: number;
    @observable district?: string;
    @observable district_gso_id?: number;
    @observable ward?: string;
    @observable ward_gso_id?: number;
    @observable zipcode?: string;
    @observable address?: string;
    @observable contact_name?: string;
    @observable phone_number?: string;
    @observable email?: string;
    @observable fax?: string;
    @observable url?: string;
    @observable description?: string;
    @observable image_ids?: Array<number>;
    @observable created_at?: string;
    @observable representative?: string;
    @observable position?: string;
    @observable industry?: IndustryModel[] = [];

    constructor() {
        makeObservable(this)
    }
}

enum VENDOR_STATUS {
    STATUS_ACTIVE = 1,
    STATUS_LOCK = 0,
}

export enum SUPPLY_BY_CURRENT_VENDOR {
    SUPPLY_BY_CURRENT_VENDOR = 1,
    NOT_SUPPLY_BY_CURRENT_VENDOR = 0
}

interface CountingUnit {
    counting_unit_name: string;
    total_quantity: number;
}

interface InventoryImportDetail {
    qty: number;
    counting_unit_id: number;
    counting_unit_name: string;
    price: number;
    value_total: number;
}

export class ListProductVendorModel {
    @observable id!: number;
    @observable name?: string;
    @observable image_ids?: number[];
    @observable product_by?: string;
    @observable made_in?: string;
    @observable vendor_name?: string;
    @observable is_active: VENDOR_STATUS = VENDOR_STATUS.STATUS_ACTIVE;
    @observable remaining: CountingUnit[] = [];
    @observable last_inventory_import: InventoryImportDetail[] = [];
    @observable total_sales: number = 0;
    @observable vendors?: VendorModel[];

    constructor() {
        makeObservable(this);
    }
}

export class IndustryModel {
    @observable code?: number = undefined;
    @observable industry?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}

export class ContactPointVendorModel {
    @observable id!: number;
    @observable name!: string;
    @observable phone_number!: string;
    @observable email!: string;
    @observable province!: string;
    @observable province_gso_id!: number;
    @observable district!: string;
    @observable district_gso_id!: number;
    @observable ward!: string;
    @observable ward_gso_id!: number;
    @observable address!: string;
    @observable position?: string;
    @observable is_active: VENDOR_STATUS = VENDOR_STATUS.STATUS_ACTIVE;

    @observable errorName?: string;
    @observable errorPhoneNumber?: string;
    @observable errorEmail?: string;
    @observable errorAddress?: string;
    @observable errorProvince?: string;
    @observable errorDistrict?: string;
    @observable errorWard?: string;

    constructor() {
        makeObservable(this);
    }
}