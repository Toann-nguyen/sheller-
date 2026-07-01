export class ManageGauranteeModel {
    id?: string | number
    name?: string
    is_active?: number
    duration_in_months?: number
    created_at?: string
}

export enum GAURANTEE_STATUS {
    STATUS_ACTIVE = 1,
    STATUS_LOCK = 0,
}