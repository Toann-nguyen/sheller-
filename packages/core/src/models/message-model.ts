import { TypeConversationModel } from "./conversation-model";

export enum MessageType {
    TEXT = 'text',
    FILE = 'file',
    PHOTO = 'photo',
    STICKER = 'sticker',
    GIF = 'gif',
    VOICE = 'voice',
    VIDEO = 'video',
    DOODLE = 'doodle',
    RECOMENDER = 'recomender',
    ECARD = 'ecard',
    LOCATION = 'location',
    REACTION = 'reaction',
    LINK = 'link',
}

export enum MessageTypeModel {
    TEXT = 'text',
    IMAGE = "photo",
    LOCATION = "location",
    COMMENT = "comment",
    RECOMMENDED = "recommended",
    REFERRAL = "referral",
}

export enum MessageStatus {
    NEW = 'NEW',
    INPROGESS = 'INPROGESS',
    SUCCESS = 'SUSCCESS',
    ERROR = 'ERROR',
}

export class MessageModel {
    id?: string | number;
    client_message_id?: string;
    message_type?: MessageTypeModel = undefined;
    conversation_id?: number = undefined;
    content?: string;
    from?: string;
    to?: string;
    avatar?: string;
    repply_message_id?: string;
    created_at?: string;
    from_sns_id?: string;
    is_seen?: boolean;
    priority_level?: number;
    reaction?: ReactionMessage[];
    reply_message_id?: string;
    status?: MessageStatus;
    timestamp?: string;
    to_sns_id?: string;
    type?: TypeConversationModel;
    attach?: {
        url: string;
        latitude: string;
        longitude: string;
        thumb?: ThumbComment,
    }
    reply_message?: MessageModel;
    data_quote: any;
}

export class ThumbComment {
    created_at?: string;
    photo?: string = undefined;
    content?: string = undefined;
    comment?: {
        from?: string;
        photo?: string;
        content?: string;
        created_at?: string;
    }
}

export class ReactionMessage {
    count!: number;
    type!: ReactionType;
}

export enum ReactionType {
    LIKE = 'like',
    LOVE = 'love',
    HAHA = 'haha',
    SURPRISE = 'surprise',
    SAD = 'sad',
    ANGRY = 'angry',
}