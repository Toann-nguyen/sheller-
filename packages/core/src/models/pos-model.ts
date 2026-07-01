import { IWarehouseAddress } from "./warehouse-address-model"

export interface IPOS {
    id?: number
    name?: string
    is_active?: number
    province?: string
    province_gso_id?: string
    district?: string
    district_gso_id?: string
    ward?: string
    ward_gso_id?: string
    address?: string
    phone_number?: string
    tax_code?: string
    branch?: string
    note?: string
    head?: IHead
    cashier?: ICashier
    images?: any[],
    image_ids?: number[],
    warehouse?: IWarehouseAddress[]
}

interface IHead {
    id?: number
    fullname?: string
}
interface ICashier {
    id?: number
    fullname?: string
}