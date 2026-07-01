export class NotificationTemplateModel {
    id?: number
    status?: NOTIFICATION_TEMPLATE_STATUS
    name?: string
    description?: string
    template_text?: string
}

export enum NOTIFICATION_TEMPLATE_STATUS {
    ACTIVE = 1,
    INACTIVE = 0
}
