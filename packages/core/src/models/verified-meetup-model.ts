import { ApproveCareOfflineType, VerificationType } from "./approve-care-offline-model";

export class VerifiedMeetupModel {
    id!: number;
    meetup_id!: number;
    customer_id!: number;
    notes!: string;
    verification_status?: number;
    verification_result?: ApproveCareOfflineType;
    verification_content?: VerifiContent;
    verification_by?: VerificationType.VERIFICATION_BY_CALL;
    meetup?: any;
    meetup_details?: any;
}

class VerifiContent {
    call?: {
        uuid?: string,
        record?: string,
        from_extension_id?: string,
    }
}