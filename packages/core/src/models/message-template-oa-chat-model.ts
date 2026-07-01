export enum MESSAGE_TEMPLATE_STATUS {
    ALL = 999,
    WAIT_ACCEPTANCE = 0,
    ACCEPTANCE = 1,
}

export enum SETTING_TEMPLATE_TYPE {
    TABLE_TYPE = 1,
    TEXT_TYPE = 2,
    OTP_TYPE = 3,
}

export enum SETTING_MESSAGE_TEMPLATE_PURPOSE {
    CONFIRM = 1,
    SUPPORT = 2,
    UPDATE_ACCOUNT = 3,
    CHANGE_SERVICE = 4,
    ANNOUCE_PROMOTION = 5
}

export class TemplateOaModel {
    content?: string;
    created_at?: string;
    id?: number;
    message_content?: string;
    oa_app_id?: string;
    oa_id?: string;
    status?: number;
    template_name?: string;
    template_purpose?: number;
    template_title?: string;
    template_type?: number;
    updated_at?: string;
    user_id?: number;
}

