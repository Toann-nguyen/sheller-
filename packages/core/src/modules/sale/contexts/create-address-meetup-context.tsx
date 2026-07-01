
import { makeObservable, runInAction } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { useEffect } from 'react';
import { ContactAPI } from '../../../based/servers';
import { CreateAddressMeetupModel, TypeAddressMeetup } from '../../../models';
import { AddressType } from '../../../models/meetup-detail-model';

export class CreateAddressMeetupFilterType {

    constructor() {
        makeObservable(this);
    }
};

export class CreateAddressMeetupContextType {
    data!: CreateAddressMeetupModel;
    onSubmitAddress?: ((customer_id: any, lead_id: any) => Promise<any>);
    onSubmitAddressRestaurant?: ((customer_id: any, lead_id: any) => Promise<any>);
    address?: any;
    setAddress!: (value) => void;
    clearAddress!: () => void
};

export const CreateAddressMeetupContext = React.createContext<CreateAddressMeetupContextType>({
    data: new CreateAddressMeetupModel(),
    onSubmitAddress: (customer_id: any, lead_id: any) => Promise.resolve(),
    onSubmitAddressRestaurant: (customer_id: any, lead_id: any) => Promise.resolve(),
    address: undefined,
    setAddress: () => { },
    clearAddress: () => { }
});

export function useCreateAddressMeetup(): CreateAddressMeetupContextType {
    return React.useContext(CreateAddressMeetupContext)
}

interface IProviderProps {
    children: React.ReactNode;
    itemUpdateAddress?: AddressType
}

const CreateAddressMeetupProvider = observer(({ children, itemUpdateAddress }: IProviderProps) => {
    let [data, setData] = React.useState<CreateAddressMeetupModel>(new CreateAddressMeetupModel());
    const [address, setAddress] = React.useState<any>();

    useEffect(() => {
        runInAction(() => {
            if (itemUpdateAddress) {
                let address = {
                    compound: {
                        commune: itemUpdateAddress.ward,
                        district: itemUpdateAddress.district,
                        province: itemUpdateAddress.province
                    },
                    formatted_address: `${itemUpdateAddress?.address}, ${itemUpdateAddress.ward}, ${itemUpdateAddress.district}, ${itemUpdateAddress.province}`,
                    geometry: {
                        location: {
                            lat: +(itemUpdateAddress.lat!),
                            lng: +(itemUpdateAddress.lng!)
                        }
                    },
                    name: itemUpdateAddress.address
                }
                setAddress(address)
                data.address!.address! = String(itemUpdateAddress?.address)
                data.address!.district = {
                    id: String(itemUpdateAddress.district_gso_id),
                    name: itemUpdateAddress.district
                }
                data.address!.province = {
                    id: itemUpdateAddress.province_gso_id,
                    name: itemUpdateAddress.province
                }
                data.address!.ward = {
                    id: itemUpdateAddress.ward_gso_id,
                    name: itemUpdateAddress.ward
                }
                data.location = {
                    lat: +(itemUpdateAddress.lat!),
                    lng: +(itemUpdateAddress.lng!)
                }
                data.name = itemUpdateAddress.address_name
                data.note = itemUpdateAddress.note
                data.type = itemUpdateAddress.type
                data.styles = itemUpdateAddress.style || []
                data.conformity = itemUpdateAddress.suitable || [];
                if (itemUpdateAddress.type === TypeAddressMeetup.COFFEE_RESTAURANT) {
                    data.open_time = moment(itemUpdateAddress.open_time, "HH:mm:ss");
                    data.end_time = moment(itemUpdateAddress.close_time, "HH:mm:ss")
                }
                data.price = itemUpdateAddress.price || 0
                data.phone = itemUpdateAddress.phone_number
                data.website = itemUpdateAddress.website
                data.isParking = itemUpdateAddress.utilities && itemUpdateAddress.utilities.indexOf(1) ? true : false
                data.exportVAT = itemUpdateAddress.utilities && itemUpdateAddress.utilities.indexOf(2) ? true : false
                data.image_ids = itemUpdateAddress?.image_ids;

            }
        })

    }, [itemUpdateAddress])

    function validatePhoneNumber(phoneNumber) {
        return /^[1-9][0-9]{9}$/.test(phoneNumber);
    }
    const clearAddress = () => {
        setData(new CreateAddressMeetupModel())
    }
    const isCheckAddress = () => {
        let isCheck = true;
        if (!data.name) {
            isCheck = false
            data.error_name = true
        } else {
            data.error_name = false
        }
        if (!data.address?.district || !data.address.province || !data.address.ward) {
            isCheck = false
            data.error_address = true
        } else {
            data.error_address = false
        }
        return isCheck
    }
    const isCheckAddressRestaurant = () => {
        let isCheck = true;

        if (!data.name) {
            isCheck = false
            data.error_name = true
        } else {
            data.error_name = false
        }
        if (!data.address?.district || !data.address.province || !data.address.ward) {
            isCheck = false
            data.error_address = true
        } else {
            data.error_address = false
        }
        if (data.price! <= 0) {
            isCheck = false
            data.err_price = true
        } else {
            data.err_price = false
        }
        if (validatePhoneNumber(data.phone)) {
            isCheck = false
            data.err_phone = true
        } else {
            data.err_phone = false
        }

        return isCheck
    }
    const onSubmitAddress = async (customer_id, lead_id) => {
        if (!isCheckAddress()) return
        let params = {
            address_name: data.name,
            note: data.note,
            type: data.type,
            lead_id: lead_id,
            customer_id: customer_id,
            province: data.address?.province!.name,
            province_gso_id: data.address?.province!.id,
            district: data.address?.district!.name,
            district_gso_id: data.address?.district!.id,
            ward: data.address?.ward!.name,
            ward_gso_id: data.address?.ward!.id,
            address: data.address?.address,
            lat: data.location?.lat || "0",
            lng: data.location?.lng || "0",

        }
        let res;
        if (!itemUpdateAddress) {
            res = await ContactAPI.postAddressMeetup(params);
        } else {
            let auth;
            if (lead_id) auth = "lead";
            if (customer_id) auth = "customer";
            res = await ContactAPI.updateAddressMeetup(Number(itemUpdateAddress.id), auth, params)
        }
        if (res.Status) {
            Object.assign(data, new CreateAddressMeetupModel());
            clearAddress()
        }
        return res;


    }
    const onSubmitAddressRestaurant = async (customer_id, lead_id) => {
        if (!isCheckAddressRestaurant()) return
        let params = {
            address_name: data.name,
            note: data.note,
            type: data.type,
            lead_id: lead_id,
            customer_id: customer_id,
            province: data.address?.province!.name,
            province_gso_id: data.address?.province!.id,
            district: data.address?.district!.name,
            district_gso_id: data.address?.district!.id,
            ward: data.address?.ward!.name,
            ward_gso_id: data.address?.ward!.id,
            address: data.address?.address,
            lat: data.location?.lat || 0,
            lng: data.location?.lng || 0,
            style: data.styles,
            suitable: data.conformity,
            utilities: [data.isParking && 1, data.exportVAT && 2],
            open_time: moment(data.open_time).format("HH:mm:ss"),
            close_time: moment(data.end_time).format("HH:mm:ss"),
            phone_number: data.phone,
            website: data.website,
            image_ids: [data?.images?.id],
            price: data.price

        }

        let res;
        if (!itemUpdateAddress) {
            res = await ContactAPI.postAddressMeetup(params);
        } else {
            res = await ContactAPI.updateAddressRestaurant(Number(itemUpdateAddress.id), params)
        }
        if (res.Status) {
            Object.assign(data, new CreateAddressMeetupModel());
        } else {
            console.log("Error:", res.Message, res.Status);

        }

        return res;
    }


    return <CreateAddressMeetupContext.Provider value={{
        data,
        onSubmitAddress,
        onSubmitAddressRestaurant,
        address,
        setAddress,
        clearAddress
    }}>
        {children}
    </CreateAddressMeetupContext.Provider >
})
export { CreateAddressMeetupProvider };

