export class ManageUnitModel {
    id?: string | number
    name?: string
    is_active?: number
    description?: string
    created_at?: string
}

export enum UNITS_STATUS {
    STATUS_ACTIVE = 1,
    STATUS_LOCK = 0,
}