export class ShippingVendorAccountModel {
    business_code?: string
    addresses?: ShipVendorAcountAddressInfor
    create_order_meta_data?: { token: string }
    create_order_type?: number
    created_at?: string
    created_by_entity_type_id?: number
    created_by_id?: number
    created_by_name?: string
    description?: string
    est_price_meta_data?: { token: string }
    est_price_type?: number
    id?: number
    is_active?: boolean
    is_default?: boolean
    meta_data?: MetaData
    name?: string
    image_ids?: number[]
    ship_vendor?: {
        code: string
        id: number
        image_ids: number[]
    }
    reseller_id?: string
    tracking_meta_data?: { token: string }
    tracking_type?: number
    warehouse_ids?: number[]
    pos_ids?: number[]
    ship_vendor_phone_number?: string
    is_cod?: number
    is_priority?: number
}

class ShipVendorAcountAddressInfor {
    address?: string
    created_at?: string
    created_by_entity_type_id?: number
    created_by_id?: number
    created_by_name?: string
    deleted_at?: string
    deleted_by_entity_type_id?: number
    deleted_by_id?: number
    deleted_by_name?: string
    district?: string
    id?: number
    is_default?: number
    lastest_update_at?: string
    lastest_update_by_entity_type_id?: number
    lastest_update_by_id?: number
    lastest_update_by_name?: string
    meta_data?: any
    notes?: string
    phone_number?: string
    province?: string
    reseller_id?: string
    ship_vendor_accounts_id?: number
    street?: string
    ward?: string
}

class MetaData {
    account_name?: string
    shop_name?: string
    token?: string
    vendor_code?: string
}

export enum SHIPPING_ACCOUNT_SERVICE {
    ACTIVATED_CODE = 1,
    SET_PRIORITY = 2
}

export enum SETUP_PICKING_ADDRESS_TYPE {
    AT_POS = 1,
    AT_WAREHOUSE = 2
}