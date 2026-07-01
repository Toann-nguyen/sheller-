import { makeObservable, observable } from "mobx";
import { AddressModel } from "./address-model";
import { ContactJobModel } from "./contact-job-model";
import { GENDER_TYPE, LANGAUGE_TYPE, TrackerDetail } from "./contact-model";
import { MessageModel } from "./message-model";
import { TagModel } from "./tag-model";

class Company {
    company_name?: string;
    business_code?: string;
    company_address?: string;
    company_phone_number?: string;
    company_email?: string;

    accountant_name?: string;
    accountant_phone_number?: string;
    accountant_email?: string;
    business_areas?: string;
    remarkable_product?: string;
    headquarter_address?: string;
}

export class CustomerModel {
    @observable id?: number = undefined;
    @observable fullname?: string = undefined;
    @observable name?: string = undefined;
    @observable email?: string = undefined;
    @observable email2?: string = undefined;
    @observable email3?: string = undefined;
    @observable firstname?: string = undefined;
    @observable middlename?: string = undefined;
    @observable lastname?: string = undefined;
    @observable cccd?: string = undefined;
    @observable timezone?: string = undefined;
    @observable phone_list: string[] = [];
    @observable phone_default?: string = undefined;
    @observable email_list: string[] = [];
    @observable email_default?: string = undefined;

    @observable phone_number?: string = undefined;
    @observable phone_number2?: string = undefined;
    @observable phone_number3?: string = undefined;

    @observable gender?: GENDER_TYPE = 1;
    @observable dob?: string = undefined;
    @observable age_group?: string = undefined;
    @observable address?: string = undefined;

    @observable type?: number = 1;
    @observable avatar?: string;

    @observable province?: string;
    @observable source?: any = undefined;
    @observable interested_products?: any = undefined;
    @observable product_name?: string;
    @observable state?: number;
    @observable language?: LANGAUGE_TYPE = 1;

    @observable company_name?: string;
    @observable business_code?: string;
    @observable company_address?: string;
    @observable company_phone_number?: string;
    @observable company_email?: string;

    @observable accountant_name?: string;
    @observable accountant_phone_number?: string;
    @observable accountant_email?: string;
    @observable business_areas?: string;
    @observable remarkable_product?: string;
    @observable headquarter_address?: string;

    @observable area?: string;
    @observable area_type?: string;

    @observable position?: string;
    @observable note?: string = undefined;
    @observable callback_at?: any;
    @observable imported_at?: string;
    @observable latest_care_at?: string;
    @observable order_qty?: string;
    @observable created_at?: string;
    @observable assign_at?: string;
    @observable latest_level_update_at?: string;

    @observable lead_id?: number;

    @observable showFullDetail?: boolean = false;

    @observable company?: Company

    @observable conversation_ids?: ConversationInContact[] | null = []

    @observable care_by?: any = undefined;

    @observable latest_message?: MessageModel = undefined;
    @observable countMessageSeen?: number = 0;
    @observable tags?: TagModel[] = []
    @observable assign_to_id?: number = undefined
    @observable assign_to_name?: string = undefined
    @observable revoked_at?: string
    @observable hobbies?: string = undefined;
    @observable interested_subjects?: string = undefined;
    @observable family_notes?: string = undefined;
    @observable type_object?: "lead" | "customer" = undefined

    @observable acc_facebook_link?: string;
    @observable acc_zalo_link?: string;
    @observable acc_line_link?: string;
    @observable avatar_ids?: string[] = [];
    @observable jobs?: ContactJobModel[] = []
    trackers?: TrackerDetail[] = []

    @observable default_address?: AddressModel = undefined;
    @observable user_configs?: any = undefined
    @observable note_count?: any = undefined

    @observable channel: any;
    @observable living_in?: string;
    @observable owarehouse?: {
        id: string,
        name: string;
    }
    @observable call_count?: {
        success: number;
        total: number
    }

    @observable email_count?: {
        success: number;
        total: number
    }

    constructor() {
        makeObservable(this)
    }
}

class ConversationInContact {
    id?: number;
    name?: string;
    avatar?: string;
    type?: string;
}
