export enum PROFILE_STATUS {
    ALL = 4,
    PENDING = 0,
    APPROVED = 1,
    REJECTED = 2,
    PROCESSING = 3,
}

export enum IS_SHIPPING_PARTNER {
    YES = 1,
    NO = 0,
}

export class ProfileOaChatModel {
    image_ids?: any[]
    birthday?: string
    categories?: string
    cccd_after_file_id?: number
    cccd_before_file_id?: number
    company?: string
    content?: string
    created_at?: string
    cvxt_file_id?: string
    document_zip?: string
    full_name?: string
    id?: number
    is_shipping_unit?: number
    link_account_oa?: string
    oa_id?: string
    phone?: string
    status?: number
    updated_at?: string
    user_id?: number
}

