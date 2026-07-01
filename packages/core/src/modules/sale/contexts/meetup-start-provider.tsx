import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { ContactAPI, DataMeetupStart } from '../../../based/servers';
import { ResponseUseCase } from '../../../models';

export class MeetupStartContextType {
    data!: DataMeetupStart;
    onSave!: (isNotCare?: boolean) => Promise<ResponseUseCase<any>>;
}

export const MeetupStartContext = React.createContext<MeetupStartContextType>({
    data: new DataMeetupStart(),
    onSave: (isNotCare?: boolean) => { throw "" }

})

export function useProviderMeetupStartContext(): MeetupStartContextType {
    return React.useContext(MeetupStartContext)
}

interface IProviderProps {
    children: React.ReactNode;
    id?: number
}

export const MeetupStartContactProvider = observer(({ children, id }: IProviderProps) => {
    const [data, setData] = React.useState<DataMeetupStart>(new DataMeetupStart());
    const context = useProviderMeetupStartContext();
    const initData = async (result?: any) => {
        let resDetail = result;
        if (!result)
            resDetail = await getDetail(id)
        if (resDetail) {
            data.id = resDetail.id;
            data.name = resDetail.name;
            data.lead_id = resDetail.lead_id;
            data.customer_id = resDetail.customer_id;
            data.repeat_type = resDetail.repeat_type;
            data.object_name = resDetail.object_name;
            data.object_phone = resDetail.object_phone;
            data.object_mail = resDetail.object_mail;
            data.object_address = resDetail.object_address;
            data.object_company = resDetail.object_company
            data.object_created_at = resDetail.object_created_at;
            data.meetup_plan_id = resDetail.meetup_plan_id;
            data.assign_to_id = resDetail.assign_to_id;
            data.assign_to_name = resDetail.assign_to_name;
            data.phone = resDetail.phone;
            data.mail = resDetail.mail;
            data.purpose = resDetail.purpose;
            data.type = resDetail.type;
            data.is_active = resDetail.is_active;
            data.created_at = moment(resDetail.created_at, "YYYY-MM-DDTHH:mm:ss");
            data.startTime = resDetail.time_start
            data.endTime = resDetail.time_end
            data.address_meetup = {
                address_name: resDetail.address_name,
                address_type: resDetail.address_type,
                address_specific: resDetail.address_specific,
                province: resDetail.province,
                province_id: resDetail.province_id,
                district: resDetail.district,
                district_id: resDetail.district_id,
                ward: resDetail.ward,
                ward_id: resDetail.ward_id,
                address: resDetail.address,
                lat: resDetail.lat,
                lng: resDetail.lng
            }
            data.todo = resDetail.meetup_details.todo;
            data.media = resDetail.meetup_details.media
            data.content = resDetail.meetup_details.content
            data.status = resDetail.status == 1 ? true : false
        }
    }
    const getDetail = async (id) => {
        let res = await ContactAPI.getMeetupDetail(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const onSave = async (isNotCare?: boolean) => {
        let resUC: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param: any = {
            meetup_id: id,
            lead_id: data.lead_id,
            customer_id: data.customer_id,
            media: data.media,
            content: data.content,
            status: isNotCare ? 0 : 1,
            todo: data.todo
        }

        const res = await ContactAPI.updatMeetupCare(param)
        if (res.Status) {
            resUC.message = "care_offline_done";
            initData()
            resUC.status = true;
            let newData = new DataMeetupStart();
            Object.assign(data, newData);
            return resUC
        } else {
            resUC.message = res.Message;
            resUC.status = false;
            return resUC;
        }

    }

    React.useEffect(() => {
        initData();
    }, [id])

    return (
        <MeetupStartContext.Provider
            value={{
                ...context,
                data: data,
                onSave
            }}
        >
            {children}
        </MeetupStartContext.Provider>
    )
})