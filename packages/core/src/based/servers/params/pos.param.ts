
interface ICashier {
    id?: number
    fullname?: string
}

interface IHeader {
    id?: number
    fullname?: string
}

export interface IWarehouseType {
    id?: number 
    name?: string 
}
export interface IPOSCreate {
    id?: number;
    is_active: number;
    name?: string;
    branch?: string
    cashier?: ICashier
    head?: IHeader
    images?: string | any;
    image_files?: File[] | string[]
    phone_number?: string
    tax_code?: string
    province?: string
    province_gso_id?: string
    district?: string
    district_gso_id?: string
    ward?: string
    ward_gso_id?: string
    address?: string
    note?: string
    image_ids?: number[]
    warehouse?: IWarehouseType[]
    has_warehouse?: number 
}