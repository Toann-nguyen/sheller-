export enum ApproveCareOfflineType {
    ALL = 0,
    VERIFICATION_STATUS_INCORRECT = 1,
    VERIFICATION_STATUS_CORRECT = 2,
}
export enum ApproveCareOfflineStatus {
    ALL = 0,
    NEW = 1,
    DOING = 2,
    DONE = 3
}

export enum VerificationType {
    VERIFICATION_BY_CALL = 1,
    VERIFICATION_BY_FACEBOOK = 2,
    VERIFICATION_BY_ZALO = 3
}
export class AddressCareContent {
    province?: string
    province_gso_id?: number
    district?: string
    district_gso_id?: number
    ward?: string
    ward_gso_id?: number
    address?: string
}
export class CoordinatesType {
    long?: number;
    lat?: number
}
export class MediaType {
    id?: number
    type?: string
}
export class CareContents {
    time?: string;
    date?: string;
    address?: AddressCareContent
    address_type?: number
    status?: number
    coordinates?: CoordinatesType
    media?: MediaType[]
    content_in_call?: string;
    purpose?: string;

}


export class ApproveCareOfflineContactModel {
    id?: number;
    lead_id?: number
    lead_name?: string;
    customer_id?: number
    customer_name?: string;
    verification_status?: number;
    verification_result?: ApproveCareOfflineType;
    verification_content?: VerifiContent;
    care_status?: any;
    verification_by?: VerificationType.VERIFICATION_BY_CALL;
    notes?: string;
    created_at?: string;
    care_content?: CareContents;
    care_by_name?: string;
    care_by_id?: number;
    lastest_update_by_name?: string;
    lastest_update_by_id?: string;
    purpose?: string;
}

class VerifiContent {
    call?: {
        uuid?: string,
        record?: string,
        from_extension_id?: string,
    }
}