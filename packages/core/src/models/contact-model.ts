import { makeObservable, observable } from "mobx";
import { AddressModel } from "./address-model";
import { ContactJobModel } from "./contact-job-model";
import { LeadLevelStatus } from "./lead-level-staus-model";
import { MessageModel } from "./message-model";
import { TagModel } from "./tag-model";
import { IUser } from "./user-model";

export class ContactModel {
    @observable id?: number;
    @observable fullname?: string;
    @observable email_list: string[] = [];
    @observable email_default?: string = undefined;
    @observable email?: string;
    @observable email2?: string;
    @observable email3?: string;
    @observable email4?: string;
    @observable email5?: string;
    @observable firstname?: string = undefined;
    @observable lastname?: string = undefined;
    @observable middlename?: string = undefined;
    @observable gender?: GENDER_TYPE = undefined;
    @observable cccd?: string = undefined;
    @observable timezone?: string = undefined;
    @observable avatar?: string = undefined;
    @observable phone_list: string[] = [];
    @observable phone_default?: string = undefined;
    @observable phone_number?: string;
    @observable phone_number2?: string;
    @observable phone_number3?: string;
    @observable phone_number4?: string;
    @observable phone_number5?: string;
    @observable dob?: string;
    @observable age_group?: string;
    @observable address?: string;
    @observable province?: string;
    @observable source: any;
    @observable channel: any;
    @observable interested_products: any;
    @observable product_name?: string;
    @observable state?: number;
    @observable language?: LANGAUGE_TYPE;
    @observable company?: string;
    @observable position?: string;
    @observable note?: string;
    @observable level?: LevelModel;
    @observable callback_at?: any;
    @observable imported_at?: string;
    @observable latest_care_at?: string;
    @observable order_qty?: string;
    @observable created_at?: string;
    @observable created_by_name?: string;
    @observable assign_at?: string;
    @observable revoked_at?: string;
    @observable latest_level_update_at?: string;
    @observable acc_facebook_link?: string;
    @observable acc_zalo_link?: string;
    @observable acc_line_link?: string;
    @observable living_in?: string;
    @observable owarehouse?: {
        id: string,
        name: string;
    }
    @observable care_by?: {
        fullname: string;
        id?: number;
        username?: string;
    }
    @observable call_count?: {
        success: number;
        total: number
    }

    @observable email_count?: {
        success: number;
        total: number
    }
    @observable conversation_ids?: ConversationInContact[] | null = [];
    @observable latest_message?: MessageModel = undefined;
    @observable countMessageSeen: number = 0;
    @observable tags: TagModel[] = [];
    @observable hobbies?: string = undefined;
    @observable interested_subjects?: string = undefined;
    @observable family_notes?: string = undefined;
    @observable avatar_ids?: string[] = [];
    @observable jobs?: ContactJobModel[] = []
    trackers?: TrackerDetail[] = []

    @observable default_address?: AddressModel = undefined
    @observable user_configs?: any = undefined
    @observable note_count?: any = undefined
    constructor() {
        makeObservable(this)
    }
}

class ConversationInContact {
    id?: number;
    name?: string;
    avatar?: string;
    type?: string;
    contact_value?: string;
}

export interface TrackerDetail {
    created_at: string;
    current_level: LeadLevelStatus;
    tracker_id: number;
    tracker_name: string;
}

export class LevelModel extends LeadLevelStatus {
    latest_update_at?: string;
}

export enum TYPE_CONTACT_SELECT {
    PHONE = 1,
    ADDRESS = 2,
    RELATIONSHIP = 4,
    COMPANY = 8
}

export enum GENDER_TYPE {
    FEAMALE = 1,
    MALE = 2,
    OTHER = 3
}

export enum LANGAUGE_TYPE {
    VIETNAMESE = 1,
    JAPANESE = 2
}

export enum ContactDynamicFilterKey {
    FILTER_TYPE_STATE = 1,
    FILTER_TYPE_CALLBACK = 2,
    FILTER_TYPE_LEAD_SOURCE = 3,
    FILTER_TYPE_AGE_GROUP = 4,
    FILTER_TYPE_GENDER = 5,
    FILTER_TYPE_LANGUAGE = 6,
    FILTER_TYPE_USER = 7,
    FILTER_TYPE_MARKETER = 8,
}

export enum SouceType {
    OBJECT_TYPE_LEAD = 1,
    OBJECT_TYPE_CUSTOMER = 2
}

export interface SouceIamgeType {
    id: number
    image_id: number
    object_type: number
}

export class FilterOptionLead {
    option_title?: string;
    option_value?: number;
}

export class SocialPlatform {
    id?: number;
    name?: string;
    code?: string;
    description?: string;
    logo?: string;
    logo_image_id?: number;
    created_at?: string; // ISO 8601 date format
}

export type LeadFilterOptionCombineType = IUser & FilterOptionLead & SocialPlatform & any

export class DynamicFilterOptionSource {
    source_url?: string;
    source_filter_key?: string;
    source_filter_options_key_mapping?: string[]
}

export class LeadDynamicFilter {
    @observable title?: string;
    @observable filter_type?: string;
    @observable filter_key?: string;
    @observable type?: ContactDynamicFilterKey;
    @observable filter_options: LeadFilterOptionCombineType[] = [];
    @observable filter_option_source?: DynamicFilterOptionSource; // Optional if not always present

    constructor() {
        makeObservable(this)
    }
}
