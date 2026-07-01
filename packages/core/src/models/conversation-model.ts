import { TypeAccountChat } from "../based/services";
import { MessageModel, ReactionType } from "./message-model";
import { TagModel } from "./tag-model";

export enum TypeConversationModel {
    ZALO_OA = 'zalo_oa',
    ZALO = "zalo",
    ZALO_ZNS = "zalo_zns",
    FACEBOOK = "facebook",
    FACEBOOK_PAGE = "facebook_page"
}
export class ConversationModel {
    id?: number = undefined;
    type?: TypeConversationModel = undefined;
    title?: string = undefined;
    avatar?: string = undefined;
    sns_friend_id?: string = undefined;
    sns_account_id?: string = undefined;
    users: ChatUserModel[] = [];
    tags: TagModel[] = [];
    is_done?: boolean = undefined;
    is_active?: boolean = undefined;
    is_seen?: boolean = undefined;
    is_spam?: boolean = undefined;
    is_track?: boolean = undefined;
    is_important?: boolean = undefined;
    is_friend?: boolean = undefined;
    latest_message?: MessageModel = undefined;
    created_at?: Date = undefined;
    deleted_at?: Date = undefined;
    lead_id?: string = undefined;
    customer_id?: string = undefined;
    count?: number = 0;
    is_connect?: boolean = undefined;
}
export class ChatUserModel {
    dob?: string = undefined;
    name?: string = undefined;
    email?: string = undefined;
    phone?: string = undefined;
    avatar?: string = undefined;
    gender?: string = undefined;
    sns_friend_id?: string = undefined;
    link_profile_fb?: string = undefined;
}

export class ConversationParamModel {
    search?: string;
    filter?: string[];
    sort?: "field=DESC || field=ASC";
    page?: number
    page_size?: number;
    type?: "zalo" | "facebook";
    is_track?: boolean;
    is_seen?: boolean = undefined;
    is_spam?: boolean = undefined;
    is_important?: boolean = undefined;
    is_link?: boolean = undefined;
    is_done?: boolean = undefined;
    tags?: number[];
    sns_account_ids?: string[];
    time_msg_start?: number;
    time_msg_end?: number;
}

export class DetailConversationParamModel {
    conversation_id?: number;
    page?: number
    page_size?: number;
}

export class ParamSendMessageModel {
    conversation_id?: number;
    message?: ParamMessageInfoModel;
}

export class ParamMessageInfoModel {
    type?: 'text' | 'file' | "reaction" | "photo"
    client_message_id?: string;
    content?: string;
    priority_level: number = 0;
    reaction?: {
        message_id?: string;
        reaction_type?: ReactionType
    };
    reply_message_id?: string;
    attach?: {
        id?: string;
    }
}

export class ChatLoginParam {
    type?: "facebook" | "zalo" = undefined
    username?: string = undefined
    password?: string = undefined
}

export class ChatUpdateAccountStatusParam {
    type?: TypeAccountChat = undefined
    account_id?: string = undefined
    active?: boolean = undefined
}

export class ChatFacebookPageZaloOAParam {
    url_redirect?: string = undefined
}



export class ParamSendReactionMessageModel {
    conversation_id?: number;
    message?: ParamMessageInfoModel;
}