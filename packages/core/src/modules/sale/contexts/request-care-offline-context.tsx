import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { ContactAPI, ContactCareOfflineExtendModel, CustomerCareOfflineExtendModel, RequestCareOfflineModel } from "../../../based/servers";
import { ContactModel, CustomerModel, MEETUP_PLAN_TYPE } from "../../../models";

export type RequestCareOfflineContextType = {
    data?: RequestCareOfflineModel;
    onSubmit: () => Promise<any>;
}
export const RequestCareOfflineContext = React.createContext<RequestCareOfflineContextType>({
    data: undefined,
    onSubmit: () => Promise.resolve(),
});
export function useRequestCareOfflinesContext(): RequestCareOfflineContextType {
    return useContext(RequestCareOfflineContext)
}

interface IProps {
    children: React.ReactNode;
    listContact?: ContactModel[];
    listCustomer?: CustomerModel[];
}

export const RequestCareOfflineProvider = observer(({ children, listContact, listCustomer }: IProps) => {
    const value = useProviderRequestCareOfflineContext({ listContact, listCustomer })
    return <RequestCareOfflineContext.Provider value={value}>{children}</RequestCareOfflineContext.Provider>
})
interface IHook {
    listContact?: ContactModel[];
    listCustomer?: CustomerModel[];
}
function useProviderRequestCareOfflineContext({ listContact, listCustomer }: IHook): RequestCareOfflineContextType {
    const [data, setRequestCareOffline] = useState<RequestCareOfflineModel>(new RequestCareOfflineModel());
    useEffect(() => {
        if (listContact && listContact.length > 0) {
            data.contacts = listContact.map((item) => {
                let obj = new ContactCareOfflineExtendModel();
                obj = { ...obj, ...item };
                return obj;
            });
            let saleTemp: any = [];
            listContact.forEach((item) => {
                if (item?.care_by && !saleTemp.find(x => x.id === item?.care_by?.id)) {
                    saleTemp.push(item.care_by);
                }
            })
            data.sales = saleTemp;
        }
    }, [listContact])

    useEffect(() => {
        if (listCustomer && listCustomer.length > 0) {
            data.customers = listCustomer.map((item) => {
                let obj = new CustomerCareOfflineExtendModel();
                obj = { ...obj, ...item };
                return obj;
            });
            let saleTemp: any = [];
            listCustomer.forEach((item) => {
                if (item?.assign_to_id && !saleTemp.find(x => x.id === item?.assign_to_id)) {
                    saleTemp.push({
                        id: item.assign_to_id,
                        fullname: item.assign_to_name,

                    });
                }
            })
            data.sales = saleTemp;
        }
    }, [listCustomer])

    const onSubmit = async () => {
        let param: any = {
            name: "",
            object_type: "",
            meetup_plan_type: MEETUP_PLAN_TYPE.MANY_CONTACT,

        }
        if (data.contacts && data.contacts.length > 0) {
            param.object_type = "lead";
            param.meetup_plans = data.contacts.map((item) => {
                return {
                    object_id: item.id,
                    object_name: item.fullname,
                    time_start: item.startTime.format("YYYY-MM-DD HH:mm:ss"),
                    time_end: item.endTime.format("YYYY-MM-DD HH:mm:ss"),
                    type: 1,
                    assign_to_id: item.care_by?.id,
                    assign_to_name: item.care_by?.fullname,
                    object_created_at: item?.created_at,
                    object_address: item?.address,
                    object_company: item?.company,
                    object_email: item?.email,
                    object_phone: item?.phone_number,
                    purpose: item.purpose,
                }
            })
        } else {
            param.object_type = "customer";
            param.meetup_plans = data.customers.map((item) => {
                return {
                    object_id: item.id,
                    object_name: item.fullname,
                    time_start: item.startTime.format("YYYY-MM-DD HH:mm:ss"),
                    time_end: item.endTime.format("YYYY-MM-DD HH:mm:ss"),
                    type: 2,
                    assign_to_id: item.assign_to_id,
                    assign_to_name: item.assign_to_name,
                    object_created_at: item?.created_at,
                    object_address: item?.address,
                    object_company: item?.company,
                    object_email: item?.email,
                    object_phone: item?.phone_number,
                    purpose: item.purpose,
                }
            })
        }
        let res = await ContactAPI.createMeetup(param);
        return res;
    }

    return {
        onSubmit,
        data,
    }
}