
export interface SnsUser {
    sns_name: string;
    profile_url: string | null;
    phone: string | null;
    avatar: string;
    dob: string | null;
    gender: number;
    created_at: string; // ISO date string
    latest_updated_at: string | null; // ISO date string or null
    deleted_at: string | null; // ISO date string or null
    id: number;
    sns_id: string;
    type: UserAccountInquueType;
    app_id: number;
}

export interface SnsAccount {
    is_connect: boolean;
    is_auto_retry: boolean;
    is_active: boolean;
    status: string;
    created_at: string; // ISO date string
    id: number;
    agent_id: number;
    type: UserAccountInquueType;
    account_login: string;
    password: string;
    link_profile_fb: string | null;
    sns_account_id: string;
    account_name: string;
    avatar: string;
    session: string;
    message_table_name: string | null;
    message_queue_table_name: string | null;
    latest_updated_at: string | null; // ISO date string or null
    deleted_at: string | null; // ISO date string or null
    created_by_id: number | null;
    updated_by_id: number | null;
    deleted_by_id: number | null;
    app_id: number;
}

export enum UserAccountInquueType {
    zalo = "zalo",
    facebook = "facebook"
}

export enum FRIEND_QUEUE_STATE {
    NEW = "NEW",
    INPROGESS = "INPROGESS",
    IS_NO_ACCEPT_AND_NAVIGATION = "IS_NO_ACCEPT_AND_NAVIGATION",
    IS_REJECT = "IS_REJECT",
    TARGET_INVALID = "TARGET_INVALID",
    SUCCESS = "SUCCESS",
    ERROR = "ERROR",
    BUG = "BUG",
    CANCEL = "CANCEL",
}
export interface FriendQueueSumariesData {
    state: FRIEND_QUEUE_STATE
    count: number
}

export interface FriendQueueModel {
    id: number;
    type: UserAccountInquueType;
    target: string;
    sns_account_id: string;
    sns_id: string;
    state: FRIEND_QUEUE_STATE;
    created_at: string; // ISO date string
    latest_updated_at: string; // ISO date string
    deleted_at: string | null; // ISO date string or null
    created_by_app_id: number;
    deleted_by_app_id: number | null;
    snsUser: SnsUser;
    snsAccount: SnsAccount;
}
