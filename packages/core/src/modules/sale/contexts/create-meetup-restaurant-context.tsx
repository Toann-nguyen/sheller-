import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import "reflect-metadata";
import { ContactAPI } from '../../../based/servers';
import { TypeAddressMeetup } from '../../../models';
import { MeetupRestaurantModel } from '../../../models/meetup-restaurant-model';
import { MeetupRestaurantContext, MeetupRestaurantContextType } from './meetup-restaurant-provider';



export type CreateMeetupRestaurantContextType = {
  data: MeetupRestaurantModel;
  onSubmitData?: (() => Promise<any>);
  address?: any;
  setAddress: (value) => void;
  onResetData?: () => void;
}

export const CreateMeetupRestaurantContext = React.createContext<CreateMeetupRestaurantContextType>({
  data: new MeetupRestaurantModel(),
  address: undefined,
  setAddress: () => { },
  onSubmitData: () => Promise.resolve(),
  onResetData: () => { }
})

export function useCreateMeetupRestaurantContext(): CreateMeetupRestaurantContextType {
  return useContext(CreateMeetupRestaurantContext)
}

interface IProps {
  children: React.ReactNode
}

export const CreateMeetupRestaurantProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useProviderCreateMeetupRestaurantContext()
  return <CreateMeetupRestaurantContext.Provider value={zoomUsValue}>{children}</CreateMeetupRestaurantContext.Provider>
})


function useProviderCreateMeetupRestaurantContext(): CreateMeetupRestaurantContextType {
  const [data, setData] = useState<MeetupRestaurantModel>(new MeetupRestaurantModel())
  const [address, setAddress] = React.useState<any>();
  const { itemUpdate, setItemUpdate, setCreate } = useContext(MeetupRestaurantContext) as MeetupRestaurantContextType;


  useEffect(() => {
    if (itemUpdate) {
      let address = {
        compound: {
          commune: itemUpdate.ward,
          district: itemUpdate.district,
          province: itemUpdate.province
        },
        formatted_address: `${itemUpdate?.address}, ${itemUpdate.ward}, ${itemUpdate.district}, ${itemUpdate.province}`,
        geometry: {
          location: {
            lat: +(itemUpdate.lat!),
            lng: +(itemUpdate.lng!)
          }
        },
        name: itemUpdate.address
      }
      setAddress(address)
      data.address!.address! = String(itemUpdate?.address)
      data.address!.district = {
        id: String(itemUpdate.district_gso_id),
        name: itemUpdate.district
      }
      data.address!.province = {
        id: itemUpdate.province_gso_id,
        name: itemUpdate.province
      }
      data.address!.ward = {
        id: itemUpdate.ward_gso_id,
        name: itemUpdate.ward
      }
      data.location = {
        lat: +(itemUpdate.lat!),
        lng: +(itemUpdate.lng!)
      }
      data.name = itemUpdate.address_name
      data.note = itemUpdate.note
      // data.type = Number(itemUpdate.type)
      data.styles = itemUpdate.style || []
      data.conformity = itemUpdate.suitable || [];
      if (itemUpdate.type === TypeAddressMeetup.COFFEE_RESTAURANT) {
        data.open_time = moment(itemUpdate.open_time, "HH:mm:ss");
        data.end_time = moment(itemUpdate.close_time, "HH:mm:ss")
      }
      data.images = itemUpdate.image_ids?.map(x => {
        if (x == null) {
          return {
            id: undefined,
            image_link: undefined,
            id_mapping: undefined
          };
        }
        return {
          id: x,
        };
      });
      data.price = +String(itemUpdate.price!).replaceAll('.00', '') || 0
      data.phone = itemUpdate.phone_number
      data.website = itemUpdate.website
      data.isParking = itemUpdate.utilities?.indexOf(1) ? true : false
      data.exportVAT = itemUpdate.utilities?.indexOf(2) ? true : false
    }
    console.log("data update", data);


  }, [itemUpdate])


  function validatePhoneNumber(phoneNumber) {
    return /^[1-9][0-9]{9}$/.test(phoneNumber);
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
  const onSubmitData = async () => {
    if (!isCheckAddressRestaurant()) return
    let params = {
      address_name: data.name,
      note: data.note,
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
      image_ids: data.images?.map((x => x.id)),
      price: data.price,
      type: "restaurent_coffee"
    }

    let res;
    if (!itemUpdate) {
      res = await ContactAPI.postAddressMeetup(params);
    }
    else {
      res = await ContactAPI.updateAddressRestaurant(Number(itemUpdate.id), params)
    }
    if (res.Status) {
      Object.assign(data, new MeetupRestaurantModel());
    } else {
      console.log("Error:", res.Message, res.Status);

    }

    return res;
  }
  const onResetData = () => {
    setData(new MeetupRestaurantModel())
  }
  return {
    data: data,
    onSubmitData,
    address,
    setAddress,
    onResetData

  }
}
