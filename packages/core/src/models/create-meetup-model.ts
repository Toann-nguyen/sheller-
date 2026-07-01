import { makeObservable, observable } from "mobx";
import moment from "moment";
import { ContactModel } from "./contact-model";
import { CustomerModel } from "./customer-model";
import { AddressMeetupModel, AddressType } from "./meetup-detail-model";

export enum RepeatTypeMeetup {
    None = 0,
    Daily = 1,
    Weekly = 2,
    Monthly = 3,
    Yearly = 4
}
export enum RepeatWeek {
    Monday = 1,
    Tuesday = 2,
    Wednesday = 3,
    Thursday = 4,
    Friday = 5,
    Saturday = 6,
    Sunday = 7
}
export enum CALENDAR_TYPE {
    CALENDAR_ONE_DAY = 1,
    CALENDAR_RANGE_DAY = 2
}

export enum MEETUP_PLAN_TYPE {
    ONE_CONTACT = 1,
    MANY_CONTACT = 2
}
export interface ListDayMeetParam {
    day?: number;
    date?: string;
    time_start?: string;
    time_end?: string;
}

export class RepeatYearModel {
    @observable date: moment.Moment = moment();
    @observable startTime: moment.Moment = moment();
    @observable endTime: moment.Moment = moment().add(1, "hour");
    constructor() {
        makeObservable(this);
    }
}
export class RepeatMonthModel {
    @observable dayInMonth: number = 1;
    @observable startTime: moment.Moment = moment();
    @observable endTime: moment.Moment = moment().add(1, "hour");
    constructor() {
        makeObservable(this);
    }
}

export class RepeatWeekModel {
    @observable dayInWeek: RepeatWeek = RepeatWeek.Monday;
    @observable startTime: moment.Moment = moment();
    @observable endTime: moment.Moment = moment().add(1, "hour");
    constructor() {
        makeObservable(this);
    }
}

export class RepeatDayModel {
    @observable startTime: moment.Moment = moment();
    @observable endTime: moment.Moment = moment().add(1, "hour");
    constructor() {
        makeObservable(this);
    }
}

export class CreateMeetupModel {
    @observable disableSelectTarget: boolean = false;
    @observable contact?: ContactModel = undefined;
    @observable customer?: CustomerModel = undefined;
    @observable type: CALENDAR_TYPE = CALENDAR_TYPE.CALENDAR_ONE_DAY; // 1: trong ngày, 2: khoảng ngày
    @observable startTime: moment.Moment = moment();
    @observable endTime: moment.Moment = moment().add(1, "hour");
    @observable purpose: string = "";
    @observable isRepeat: boolean = false;
    @observable repeatType: RepeatTypeMeetup = RepeatTypeMeetup.None;
    @observable repeatWeeks?: RepeatWeekModel[] = [];
    @observable repeatDay?: RepeatDayModel = new RepeatDayModel();
    @observable repeatMonth?: RepeatMonthModel[] = [];
    @observable repeatYear?: RepeatYearModel[] = [];
    @observable errorValidate: string = "";
    @observable errorTarget: string = "";
    @observable address_meetup?: AddressMeetupModel = undefined;
    @observable list_address?: AddressType[] = [];
    constructor() {
        makeObservable(this);
    }
}