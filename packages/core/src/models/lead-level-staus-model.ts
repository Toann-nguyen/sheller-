export class LeadLevelStatus {
    id?: number
    name?: string
    short_name?: string
    description?: string
    alias?: string
    sort_order?: number
    lead_level_group_id?: number
    lead_level_parent_id?: number
    is_default?: number = 0
    is_crossing_close_able?: number = 0
    is_able_to_close_deal?: number = 0
    is_order_deposit_able?: number = 0
    is_customer_convert_able?: number = 0
    is_dead_lead?: number = 0
    is_jumped_level?: number = 0
    is_test?: number = 0
    meta_data?: {
        test_success_level: number,
        test_not_engaged_level: number,
        test_cancel_level: number,
        paid_percent: number
    }
    created_at?: string
    children?: LeadLevelStatus[]
}
