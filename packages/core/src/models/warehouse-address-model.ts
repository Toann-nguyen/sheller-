export interface IWarehouseAddress {
    id?: number
    name?: string
    is_active?: number
    managed_by?: IManaged
    phone_number?: string
    address?: string
    description?: string
    is_default?: number
    province?: IProvince
    district?: IDistrict
    ward?: IWard
    image_ids?: number[]
    created_by?: ICreated
    created_at?: string,
    warehouse_processing_order_total?: number;
}

interface IProvince {
    id?: number
    name?: string
}
interface IDistrict {
    id?: number
    name?: string
}
interface IWard {
    id?: number
    name?: string
}
interface ICreated {
    id?: number
    entity_type_id?: number
    text?: string
}
interface IManaged {
    id?: number
    entity_type_id?: number
    text?: string,
    fullname?: string,
}