import { observer } from "mobx-react";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { ContactAPI } from "../../../based/servers";
import { AddressType, CALENDAR_TYPE, ContactModel, CreateMeetupModel, CustomerModel, ListDayMeetParam, MEETUP_PLAN_TYPE, RepeatTypeMeetup, TypeAddressMeetup } from "../../../models";
import { useCoreStores } from "../../../stores";

export type CreateMeetupContextType = {
    data?: CreateMeetupModel;
    submit: (assignToMe?: boolean) => Promise<any>;
    submitPlan: () => Promise<any>;
    plans: any[];
    itemUpdateAddress?: AddressType;
    setItemUpdateAddress: (value: AddressType) => void;
    refreshDataAddress: () => Promise<any>;
}
export const CreateMeetupContext = React.createContext<CreateMeetupContextType>({
    data: undefined,
    submit: () => Promise.resolve(),
    submitPlan: () => Promise.resolve(),
    plans: [],
    itemUpdateAddress: undefined,
    setItemUpdateAddress: () => { },
    refreshDataAddress: async () => { },
});
export function useCreateMeetupContext(): CreateMeetupContextType {
    return useContext(CreateMeetupContext)
}

interface IProps {
    children: React.ReactNode;
    contact?: ContactModel;
    customer?: CustomerModel;
}

export const CreateMeetupProvider = observer(({ children, contact, customer }: IProps) => {
    const value = useProviderCreateMeetupContext({ contact, customer })
    return <CreateMeetupContext.Provider value={value}>{children}</CreateMeetupContext.Provider>
})
interface IHook {
    contact?: ContactModel;
    customer?: CustomerModel;
}
function useProviderCreateMeetupContext({ contact, customer }: IHook): CreateMeetupContextType {
    const [data, setCreateMeetup] = useState<CreateMeetupModel>(new CreateMeetupModel());
    const [plans, setPlans] = useState<any[]>([]);
    const [itemUpdateAddress, setItemUpdateAddress] = React.useState<AddressType>(undefined!);
    const { sessionStore } = useCoreStores();
    const getListAddress = async ({ lead_id, customer_id }: { lead_id?: number, customer_id?: number }) => {
        let param;
        if (lead_id) {
            param = {
                lead_id: lead_id
            }
        } else if (customer_id) {
            param = {
                customer_id: customer_id
            }
        }
        let res = await ContactAPI.listAddressMeetup(param);
        if (res.Status) {
            return res.Data.data;
        } else {
            console.log("erorr address: ", res.Message);
        }
        return undefined;
    }
    const getListAddressRestaurent = async () => {
        let res = await ContactAPI.listAddressRestaurent();
        if (res.Status) {
            return res.Data.data;
        } else {
            console.log("erorr address: ", res.Message);

        }
        return undefined;
    }

    const refreshDataAddress = async () => {
        let addressHome = []
        if (data.contact || data.customer) {
            let resAddressHome = await getListAddress({ lead_id: data.contact?.id, customer_id: data.customer?.id })
            addressHome = resAddressHome.map(item => {
                let x = new AddressType();
                x.address = item.address;
                x.created_at = item.created_at;
                x.created_by_id = item.created_by_id;
                x.created_by_name = item.created_by_name;
                x.customer_id = item.customer_id;
                x.deleted_at = item.deleted_at;
                x.deleted_by_id = item.deleted_by_id;
                x.deleted_by_name = item.deleted_by_name;
                x.district = item.district;
                x.id = item.id;
                x.lastest_update_at = item.lastest_update_at;
                x.lastest_update_by_id = item.lastest_update_by_id;
                x.lastest_update_by_name = item.lastest_update_by_name;
                x.lat = item.lat;
                x.lead_id = item.lead_id;
                x.lng = item.lng;
                x.address_name = item.address_name;
                x.note = item.note;
                x.province = item.province;
                x.province_gso_id = item.province_gso_id;
                x.district_gso_id = item.district_gso_id;
                x.type = item.type;
                x.ward = item.ward;
                x.ward_gso_id = item.ward_gso_id
                return x
            })
        }
        let resRestauran = await getListAddressRestaurent()
        let addressRestaurent = resRestauran.map(item => {
            let x = new AddressType();
            x.address = item.address;//
            x.created_at = item.created_at;//
            x.created_by_id = item.created_by_id;//
            x.created_by_name = item.created_by_name;//
            // x.customer_id = item.customer_id;
            x.deleted_at = item.deleted_at;//
            x.deleted_by_id = item.deleted_by_id;//
            x.deleted_by_name = item.deleted_by_name;//
            x.district = item.district;//
            x.district_gso_id = item.district_gso_id;//
            x.id = item.id; //
            x.lastest_update_at = item.lastest_update_at;//
            x.lastest_update_by_id = item.lastest_update_by_id;//
            x.lastest_update_by_name = item.lastest_update_by_name;//
            x.lat = item.lat;//
            // x.lead_id = item.lead_id;
            x.lng = item.lng;//
            x.address_name = item.address_name; //
            x.note = item.note;
            x.province = item.province;//
            x.province_gso_id = item.province_gso_id;//
            x.type = TypeAddressMeetup.COFFEE_RESTAURANT;
            x.ward = item.ward;//
            x.ward_gso_id = item.ward_gso_id;//
            x.style = item.style; //
            x.price = item.price.replace(".00", ""); //
            x.open_time = item.open_time //
            x.close_time = item.close_time;//
            x.suitable = item.suitable;//
            x.utilities = item.utilities;//
            x.phone_number = item.phone_number;//
            x.website = item.website;//
            x.image_ids = item.image_ids

            return x
        })
        data.list_address = [...addressHome, ...addressRestaurent]
    }

    useMemo(async () => {
        refreshDataAddress()
    }, [data.contact, data.customer])

    useEffect(() => {
        if (contact) {
            data.disableSelectTarget = true;
            data.contact = contact;
        }
    }, [contact])

    useEffect(() => {
        if (customer) {
            data.disableSelectTarget = true;
            data.customer = customer;
        }
    }, [customer])

    const submit = async (assignToMe?: boolean) => {
        data.errorTarget = "";
        if (!data.contact && !data.customer) {
            data.errorTarget = "please_select_contact_customer";
            return {
                Status: false,
            }
        }
        let metupData;
        if (data.contact) {
            metupData = {
                object_id: data.contact?.id,
                object_name: data.contact?.fullname,
                type: 1, //1 là contact
                assign_to_id: assignToMe ? sessionStore.profile?.id : data.contact?.care_by?.id,
                assign_to_name: assignToMe ? sessionStore.profile?.fullname : data.contact?.care_by?.fullname,
                object_created_at: data.contact?.created_at,
                object_address: data.contact?.address,
                object_company: data.contact?.company,
                object_email: data.contact?.email,
                object_phone: data.contact?.phone_number,
                purpose: data.purpose,
            }
        }
        if (data.customer) {
            metupData = {
                object_id: data.customer?.id,
                object_name: data.customer?.fullname,
                type: 2, // là khách hàng
                assign_to_id: assignToMe ? sessionStore.profile?.id : data.customer?.assign_to_id,
                assign_to_name: assignToMe ? sessionStore.profile?.fullname : data.customer?.assign_to_name,
                object_created_at: data.customer?.created_at,
                object_address: data.customer?.address,
                object_company: data.customer?.company,
                object_email: data.customer?.email,
                object_phone: data.customer?.phone_number,
                purpose: data.purpose,
            }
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
            data.errorValidate = "please_enter_time";
        }
        let param = {
            name: "",
            address: {
                ...data.address_meetup,
                address_name: data.address_meetup?.address_name,
            },
            object_type: data.contact ? "lead" : 'customer',
            calendar_type: data.type,
            repeat_type: data.repeatType,
            meetup_plan_type: MEETUP_PLAN_TYPE.ONE_CONTACT,
            time_start: data.type === CALENDAR_TYPE.CALENDAR_ONE_DAY ? data.startTime.format("YYYY-MM-DD HH:mm:ss") : data.startTime.startOf('date').format("YYYY-MM-DD HH:mm:ss"),
            time_end: data.type === CALENDAR_TYPE.CALENDAR_ONE_DAY ? data.endTime.format("YYYY-MM-DD HH:mm:ss") : data.endTime.endOf('date').format("YYYY-MM-DD HH:mm:ss"),
            meetup_plans: [metupData],
            list_day,
        }
        let res = await ContactAPI.createMeetup(param);
        if (res.Status) {
            Object.assign(data, new CreateMeetupModel());
            data.errorValidate = "";
        }
        return res;
    }

    const submitPlan = async () => {
        try {
            if (data.repeatType === RepeatTypeMeetup.None) {
                let temp: any = {
                    date: data.startTime.startOf('date').format("YYYY-MM-DD"),
                    time_start: data.startTime.format('HH:mm'),
                    time_end: data.endTime.format('HH:mm'),
                }
                if (data.type === CALENDAR_TYPE.CALENDAR_RANGE_DAY) {
                    temp.date_end = data.endTime.endOf('date').format("YYYY-MM-DD");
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
                data.errorValidate = "please_enter_time";
                return {
                    Status: false
                };
            }
            let param = {
                repeat_type: data.repeatType,
                time_start: data.startTime.startOf('date').format("YYYY-MM-DD HH:mm:ss"),
                time_end: data.endTime.endOf('date').format("YYYY-MM-DD HH:mm:ss"),
                list_day,
            }
            let res = await ContactAPI.planMeetup(param);
            if (res.Status) {
                setPlans(res.Data.data);
                data.errorValidate = "";
            } else {
                setPlans([]);
                data.errorValidate = "please_enter_time";
            }
            return res;
        } catch (e) {
            return e;
        }
    }

    return {
        itemUpdateAddress,
        setItemUpdateAddress,
        submit,
        submitPlan,
        data,
        plans,
        refreshDataAddress,
    }
}