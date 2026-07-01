export class NotificationSettingModel {
    id?: number
    title?: string
    status?: NOTIFICATION_SETTING_STATUS
    created_by_id?: number
    created_by_name?: string
    created_at?: string
    type?: NOTIFICATION_EVENT_TYPE
    level?: string
    is_remid_befor?: number // 0 is has not reminder, 1 is has reminder
}

export enum NOTIFICATION_EVENT_TYPE {
    TYPE_CONTACT = 1,
    TYPE_CONTACT_CARE = 2,
    TYPE_PACKAGE = 3,
    TYPE_PRODUCT = 4,
    TYPE_ORDER = 5,
}


export enum NOTIFICATION_SETTING_STATUS {
    STATUS_ACTIVE = 1,
    STATUS_INACTIVE = 0
}

export enum NOTIFICATION_TIME_REMINDER_TYPE {
    TYPE_MINUTE = 1,
    TYPE_HOUR = 2,
    TYPE_DAY = 3
}

