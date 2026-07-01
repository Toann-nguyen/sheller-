export class ManageTaxModel {
    id?: string | number
    name?: string
    rate!: number
    is_default!: number
    status?: number
    description?: string
    created_at?: string
}

export enum TAX_STATUS {
    STATUS_ACTIVE = 1,
    STATUS_LOCK = 0,
}