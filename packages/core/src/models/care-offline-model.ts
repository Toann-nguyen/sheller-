import { ApproveCareOfflineContactModel } from "./approve-care-offline-model";

export class CareOfflineModel extends ApproveCareOfflineContactModel {
    meetup_id?: number;
    meetup?: MeetupType;

}
export class MeetupType {
    id?: number;
    name?: string;
    meetup_plan_id?: string;
    lead_id?: number;
    customer_id?: string;
    repeat_type?: number;
    status?: number;
    task_ids?: number[];
    address_name?: string;
    address_specific?: string;
    address_type?: number;
    province?: string;
    province_id?: number
    district?: string;
    district_id?: number
    ward?: string;
    ward_id?: number;
    lat?: string;
    lng?: string;
    object_name?: string;
    object_phone?: string;
    object_mail?: string;
    object_company?: string;
    object_address?: string;
    object_created_at?: string;
    assign_to_id?: number;
    assign_to_name?: string;
    phone?: string;
    mail?: string;
    purpose?: string;
    type?: string;
    time_start?: string;
    time_end?: string;
    is_active?: number;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string;
    lastest_update_by_id?: number;
    lastest_update_by_name?: string;
    lastest_update_at?: string;
    deleted_by_id?: number;
    deleted_by_name?: string;
    deleted_at?: string;

}
