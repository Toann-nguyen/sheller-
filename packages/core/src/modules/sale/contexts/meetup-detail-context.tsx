
import { makeObservable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { ContactAPI } from '../../../based/servers';
import { TypeAddressMeetup } from '../../../models';
import { AddressType, MeetupDetailModel } from '../../../models/meetup-detail-model';
export class MeetupDetailFilterType {

    constructor() {
        makeObservable(this);
    }
};

export class MeetupDetailContextType {
    data!: MeetupDetailModel;
    onEditMeetup!: () => Promise<any>;
    fetchData!: () => void;
    setItemUpdateAddress!: (value: AddressType) => void;
    itemUpdateAddress!: AddressType;
    updateTimeMeetup!: () => Promise<any>;
    isValidate!: () => boolean;
};

export const MeetupDetailContext = React.createContext<MeetupDetailContextType>({
    data: new MeetupDetailModel(),
    onEditMeetup: () => new Promise(() => { }),
    fetchData: () => { },
    setItemUpdateAddress: (value: AddressType) => { },
    itemUpdateAddress: new AddressType(),
    updateTimeMeetup: () => new Promise(() => { }),
    isValidate: () => true
});

export function useMeetupDetail(): MeetupDetailContextType {
    return React.useContext(MeetupDetailContext)
}

interface IProviderProps {
    children: React.ReactNode;
    id: number;
}

const MeetupDetailProvider = observer(({ children, id }: IProviderProps) => {
    let [data, setData] = React.useState<MeetupDetailModel>(new MeetupDetailModel());
    const [itemUpdateAddress, setItemUpdateAddress] = React.useState<AddressType>(undefined!);


    const initData = async (result?: any) => {
        let resDetail = result;
        if (!result)
            resDetail = await getDetail(id)
        if (resDetail) {
            let resAddress = await getListAddress(resDetail.lead_id, resDetail.customer_id);
            let resAddressRestaurent = await getListAddressRestaurent();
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
            data.type_meetup = +resDetail.type || 1
            // data.time_start = resDetail.time_start;
            // data.time_end = resDetail.time_end;
            data.is_active = resDetail.is_active;
            data.created_at = moment(resDetail.created_at, "YYYY-MM-DDTHH:mm:ss");
            data.startTime = moment(resDetail.time_start, "YYYY-MM-DDTHH:mm:ss")
            data.endTime = resDetail.time_end
            data.status = resDetail.status == 1 ? true : false
            data.address_meetup = {
                address_name: resDetail.address_name,
                address_type: resDetail.address_type,
                address_specific: resDetail.address_specific,
                province: resDetail.province,
                province_gso_id: resDetail.province_gso_id,
                district: resDetail.district,
                district_gso_id: resDetail.district_gso_id,
                ward: resDetail.ward,
                ward_gso_id: resDetail.ward_gso_id,
                address: resDetail.address,
                lat: resDetail.lat,
                lng: resDetail.lng
            }
            data.list_address = []
            let addressHome = resAddress.map(item => {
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
                x.type = item.type;
                x.ward = item.ward;
                x.ward_gso_id = item.ward_gso_id
                return x
            })
            let addressRestaurent = resAddressRestaurent.map(item => {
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
            data.list_address = [...data.list_address, ...addressHome, ...addressRestaurent]
            if (data.address_meetup.address) {
                data.isShowListAddress = false
            }
        }
    }

    const getDetail = async (id) => {
        let res = await ContactAPI.getMeetupDetail(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }
    const getListAddress = async (lead_id, customer_id) => {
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

    const updateTimeMeetup = async () => {
        const param = {
            type: data.type_meetup, //1 chỉ lần này, 2 các lần tiếp theo, 3 tất cả
            time_start: moment(data.startTime).format("HH:mm:ss"),
            time_end: moment(data.endTime).format("HH:mm:ss"),
            date: moment(data.date).format("YYYY/MM/DD"),
        }
        const res = await ContactAPI.updateTimeMeetup(data.id!, param)
        if (res.Status) {
            initData();
        }
        return res

    }

    React.useEffect(() => {
        initData();
    }, [id])


    const onEditMeetup = async () => {
        const param = {
            purpose: data.purpose,
            address_name: data.address_meetup?.address_name,
            address_type: data.address_meetup?.address_type || TypeAddressMeetup.HOME,
            address_specific: data.address_meetup?.address,
            province: data.address_meetup?.province,
            province_gso_id: data.address_meetup?.province_gso_id,
            district: data.address_meetup?.district,
            district_gso_id: data.address_meetup?.district_gso_id,
            ward: data.address_meetup?.ward,
            ward_gso_id: data.address_meetup?.ward_gso_id,
            lat: data.address_meetup?.lat,
            lng: data.address_meetup?.lng
        }

        let res = await ContactAPI.editMeetup(data.id, param);
        if (res.Status) {
            initData()
        }
        return res
    }
    const isValidate = () => {
        let isCheck = true
        if (!moment(data.startTime).isValid() || !moment(data.endTime).isValid()) {
            isCheck = false
            data.err_time! = true
        } else { data.err_time! = false }
        if (!data.address_meetup) {
            isCheck = false
            data.err_address = true
        } else { data.err_address = false }
        return isCheck
    }

    return <MeetupDetailContext.Provider value={{
        data,
        onEditMeetup,
        fetchData: initData,
        itemUpdateAddress,
        updateTimeMeetup,
        setItemUpdateAddress,
        isValidate
    }}>
        {children}
    </MeetupDetailContext.Provider >
})
export { MeetupDetailProvider };

