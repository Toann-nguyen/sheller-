

import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from "react";
import { ContactAPI } from '../../../based/servers';
import { AddressType, CALENDAR_TYPE, ContactModel, CustomerModel, ListDayMeetParam, MEETUP_PLAN_TYPE, RepeatDayModel, RepeatMonthModel, RepeatTypeMeetup, RepeatWeekModel, RepeatYearModel } from '../../../models';

export class AddMeetupPlanData {
    @observable customer?: CustomerModel = undefined;
    @observable contact?: ContactModel = undefined;
    @observable status?: number = 1;
    @observable purpose?: string = undefined;
    @observable address?: AddressType = undefined;
    @observable typeTime: CALENDAR_TYPE = CALENDAR_TYPE.CALENDAR_ONE_DAY;
    @observable isRepeat: boolean = false;
    @observable endTime: number = 30;
    @observable isTimeSetup: boolean = false;
    @observable timeStart: moment.Moment = moment();
    @observable timeEnd: moment.Moment = moment().add('minute', 30);
    @observable repeatWeeks?: RepeatWeekModel[] = [];
    @observable repeatDay?: RepeatDayModel = new RepeatDayModel();
    @observable repeatMonth?: RepeatMonthModel[] = [];
    @observable repeatYear?: RepeatYearModel[] = [];
    @observable repeatType: RepeatTypeMeetup = RepeatTypeMeetup.None;

    @observable note?: string = undefined;

    constructor() {
        makeObservable(this);
    }
}

export class AddMeetupPlanContextType {
    data!: AddMeetupPlanData;
    submit!: () => Promise<any>;
};

interface IProviderProps {
    children: React.ReactNode;
}

export const AddMeetupPlanContext = React.createContext<AddMeetupPlanContextType>({
    data: new AddMeetupPlanData(),
    submit: () => Promise.resolve(),
});

export const useAddMeetupPlanContext = () => {
    return React.useContext(AddMeetupPlanContext) as AddMeetupPlanContextType;
}

export const AddMeeupPlanProvider = observer(({ children }: IProviderProps) => {
    let context = useAddMeetupPlanHook();

    return <AddMeetupPlanContext.Provider value={context}>
        {children}
    </AddMeetupPlanContext.Provider>
})

const useAddMeetupPlanHook = () => {
    const [data, setData] = React.useState<AddMeetupPlanData>(new AddMeetupPlanData());
    const [plans, setPlans] = React.useState<any[]>([]);
    const submit = async () => {
        let metupData = {
            object_id: data.contact?.id,
            object_name: data.contact?.fullname,
            type: 1,
            assign_to_id: data.contact?.care_by?.id,
            assign_to_name: data.contact?.care_by?.fullname,
            object_created_at: data.contact?.created_at,
            object_address: data.contact?.address,
            object_company: data.contact?.company,
            object_email: data.contact?.email,
            object_phone: data.contact?.phone_number,
            purpose: data.purpose,
        }

        let list_day: ListDayMeetParam[] = [];
        if (data.repeatType === RepeatTypeMeetup.Daily) {
            list_day = [{
                time_start: data.repeatDay?.startTime.format("HH:mm:ss"),
                time_end: data.repeatDay?.endTime.format("HH:mm:ss"),
            }]
        }
        if (data.repeatType === RepeatTypeMeetup.Weekly && data.repeatWeeks && data.repeatWeeks.length > 0) {
            list_day = data.repeatWeeks?.map((item) => {
                return {
                    day: item.dayInWeek,
                    time_start: item?.startTime.format("HH:mm:ss"),
                    time_end: item?.endTime.format("HH:mm:ss"),
                };
            })
        }
        if (data.repeatType === RepeatTypeMeetup.Monthly && data.repeatMonth) {
            list_day = data.repeatMonth?.map((item) => {
                return {
                    day: item.dayInMonth,
                    time_start: item?.startTime.format("HH:mm:ss"),
                    time_end: item?.endTime.format("HH:mm:ss"),
                };
            })
        }
        if (data.repeatType === RepeatTypeMeetup.Yearly && data.repeatYear) {
            list_day = data.repeatYear?.map((item) => {
                return {
                    date: item.date.format("YYYY/MM/DD"),
                    time_start: item?.startTime.format("HH:mm:ss"),
                    time_end: item?.endTime.format("HH:mm:ss"),
                };
            })
        }

        if (data.repeatType !== RepeatTypeMeetup.None && list_day.length === 0) {
            // data.errorValidate = "please_enter_time";
        }
        let address = {
            "address_name": data.address?.name,
            "address_type": data.address?.type, // 1: nhà hàng caffe, 2: Nhà riêng, 3: văn phòng, 4: khác
            "address_specific": data.address?.address,
            "province": data.address?.province,
            "province_id": data.address?.province_id,
            "district": data.address?.district,
            "district_id": data.address?.district_id,
            "ward": data.address?.ward,
            "ward_id": data.address?.ward_id,
            "lat": data.address?.lat,
            "lng": data.address?.lng

        }
        let param = {
            name: "",
            object_type: "lead",
            calendar_type: data.typeTime,
            repeat_type: data.repeatType,
            meetup_plan_type: MEETUP_PLAN_TYPE.ONE_CONTACT,
            time_start: data.typeTime === CALENDAR_TYPE.CALENDAR_ONE_DAY ? data.timeStart.format("YYYY-MM-DD HH:mm:ss") : data.timeStart.startOf('date').format("YYYY-MM-DD HH:mm:ss"),
            time_end: data.typeTime === CALENDAR_TYPE.CALENDAR_ONE_DAY ? data.timeEnd.format("YYYY-MM-DD HH:mm:ss") : data.timeEnd.endOf('date').format("YYYY-MM-DD HH:mm:ss"),
            meetup_plans: [metupData],
            list_day,
            address: data.address ? address : undefined,
        }
        let res = await ContactAPI.createMeetup(param);
        if (res.Status) {

        }
        return res;
    }

    const submitPlan = async () => {
        try {
            if (data.repeatType === RepeatTypeMeetup.None) {
                let temp: any = {
                    date: data.timeStart.startOf('date').format("YYYY-MM-DD"),
                    time_start: data.timeStart.format('HH:mm'),
                    time_end: data.timeEnd.format('HH:mm'),
                }
                if (data.typeTime === CALENDAR_TYPE.CALENDAR_RANGE_DAY) {
                    temp.date_end = data.timeEnd.endOf('date').format("YYYY-MM-DD");
                }
                setPlans([temp]);
                return {
                    Status: true
                };
            }
            let list_day: ListDayMeetParam[] = [];
            if (data.repeatType === RepeatTypeMeetup.Daily) {
                list_day = [{
                    time_start: data.repeatDay?.startTime.format("HH:mm:ss"),
                    time_end: data.repeatDay?.endTime.format("HH:mm:ss"),
                }]
            }
            if (data.repeatType === RepeatTypeMeetup.Weekly && data.repeatWeeks && data.repeatWeeks.length > 0) {
                list_day = data.repeatWeeks?.map((item) => {
                    return {
                        day: item.dayInWeek,
                        time_start: item?.startTime.format("HH:mm:ss"),
                        time_end: item?.endTime.format("HH:mm:ss"),
                    };
                })
            }
            if (data.repeatType === RepeatTypeMeetup.Monthly && data.repeatMonth) {
                list_day = data.repeatMonth?.map((item) => {
                    return {
                        day: item.dayInMonth,
                        time_start: item?.startTime.format("HH:mm:ss"),
                        time_end: item?.endTime.format("HH:mm:ss"),
                    };
                })
            }
            if (data.repeatType === RepeatTypeMeetup.Yearly && data.repeatYear) {
                list_day = data.repeatYear?.map((item) => {
                    return {
                        date: item.date.format("YYYY/MM/DD"),
                        time_start: item?.startTime.format("HH:mm:ss"),
                        time_end: item?.endTime.format("HH:mm:ss"),
                    };
                })
            }
            if (list_day.length === 0) {
                // data.errorValidate = "please_enter_time";
                return {
                    Status: false
                };
            }
            let param = {
                repeat_type: data.repeatType,
                time_start: data.timeStart.startOf('date').format("YYYY-MM-DD HH:mm:ss"),
                time_end: data.timeEnd.endOf('date').format("YYYY-MM-DD HH:mm:ss"),
                list_day,
            }
            let res = await ContactAPI.planMeetup(param);
            if (res.Status) {
                setPlans(res.Data.data);
                // data.errorValidate = "";
            } else {
                setPlans([]);
                // data.errorValidate = "please_enter_time";
            }
            return res;
        } catch (e) {
            return e;
        }
    }

    return {
        data,
        plans,
        submit,
        submitPlan,
    }
}