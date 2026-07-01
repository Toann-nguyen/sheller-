import { makeObservable, observable } from "mobx";
import { v4 } from "uuid";
import { NOTIFICATION_EVENT_TYPE, NOTIFICATION_SETTING_STATUS, NOTIFICATION_TIME_REMINDER_TYPE, NotificationSettingModel } from "../../../models";
export class NotificationSettingCategory {
    @observable id?: number = undefined
    @observable categoryName?: string = undefined
    @observable type?: NOTIFICATION_EVENT_TYPE = undefined
    @observable status?: NOTIFICATION_SETTING_STATUS = NOTIFICATION_SETTING_STATUS.STATUS_ACTIVE
    @observable actionGroup?: NotifySettingEventList[]

    constructor() {
        makeObservable(this)
    }
}

export class NotificationTimeReminder {
    uuid?: string = v4()
    @observable value?: string = "0"
    @observable type?: NOTIFICATION_TIME_REMINDER_TYPE = NOTIFICATION_TIME_REMINDER_TYPE.TYPE_MINUTE

    constructor() {
        makeObservable(this)
    }

}

export class NotificationDataEvent {
    // uuid?: string = v4()
    @observable title?: string
    @observable notification_event_id?: number
    @observable notification_template_id?: number
    @observable status: NOTIFICATION_SETTING_STATUS = NOTIFICATION_SETTING_STATUS.STATUS_ACTIVE
    @observable role_id?: number
    @observable is_remid_before?: number = 0
    @observable created_by_id?: number
    @observable created_by_name?: string
    @observable created_at?: string
    @observable send_reminder_befores: NotificationTimeReminder[] = [new NotificationTimeReminder()]
    @observable id?: number
    @observable type?: NOTIFICATION_EVENT_TYPE
    @observable level?: string

    constructor() {
        makeObservable(this)
    }
}


export class NotifySettingEventList extends NotificationSettingModel {
    @observable dataEventList: NotificationDataEvent[] = []
    constructor() {
        super()
        makeObservable(this)
    }
}

