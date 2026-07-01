import { LeadLevelSetModel } from "./lead-level-set-model"
import { LeadLevelStatus } from "./lead-level-staus-model"

export class TrackerModel {
    id?: number
    tracker_number?: string
    is_active?: number
    created_at?: string
    tracker?: LeadLevelSetModel
    current_level?: LeadLevelStatus
    level_histories?: LevelHistory[]
}

export class LevelHistory {
    lead_id?: number
    lead_tracker_id?: number
    customer_id?: number
    customer_tracker_id?: number
    tracker_id?: number
    tracker_number?: string

    from_level_id?: number
    from_level_name?: string
    from_level_short_name?: string
    to_level_alias?: string
    to_level_id?: number
    to_level_name?: string
    to_level_short_name?: string

    from_lead_level_id?: number
    from_lead_level_name?: string
    from_lead_level_short_name?: string
    to_lead_level_id?: number
    to_lead_level_name?: string
    to_lead_level_short_name?: string
    to_lead_level_alias?: string
    created_at?: string

}