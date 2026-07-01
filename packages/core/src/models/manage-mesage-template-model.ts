export class ManageMessagTemplateModel {
    id?: string | number
    name?: string
    tag?: string    
    content?: string
}

export enum MESSAGTEMPLATE_STATUS {
    STATUS_ACTIVE = 1,
    STATUS_LOCK = 0,
}