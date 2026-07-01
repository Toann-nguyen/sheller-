export enum VENDOR_STATUS {
    STATUS_ACTIVE = 1,
    STATUS_LOCK = 0,
}

export class ManageVendorModel {
    id!: number;
    name!: string;
    is_active!: number;
    country?: string;
    city?: string;
    province?: string;
    province_gso_id?: number;
    district?: string;
    district_gso_id?: number;
    ward?: string;
    ward_gso_id?: number;
    zipcode?: string;
    address?: string;
    contact_name?: string;
    phone_number?: string;
    email?: string;
    fax?: string;
    url?: string;
    description?: string;
    image_ids?: Array<number>;
    logo?: string;
    created_at?: string;
}