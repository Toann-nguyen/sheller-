import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import "reflect-metadata";
import { ContactAPI } from '../../../based/servers';
import { MeetupRestaurantModel } from '../../../models/meetup-restaurant-model';


export type DetailMeetupRestaurantContextType = {
  data: MeetupRestaurantModel;
}

export const DetailMeetupRestaurantContext = React.createContext<DetailMeetupRestaurantContextType>({
  data: new MeetupRestaurantModel(),
})

export function useDetailMeetupRestaurantContext(): DetailMeetupRestaurantContextType {
  return useContext(DetailMeetupRestaurantContext)
}

interface IProps {
  children: React.ReactNode;
  id: number
}

export const DetailMeetupRestaurantProvider = observer(({ children, id }: IProps) => {
  const zoomUsValue = useProviderDetailMeetupRestaurantContext(id)
  return <DetailMeetupRestaurantContext.Provider value={zoomUsValue}>{children}</DetailMeetupRestaurantContext.Provider>
})


function useProviderDetailMeetupRestaurantContext(id): DetailMeetupRestaurantContextType {
  const [data, setData] = useState<MeetupRestaurantModel>(new MeetupRestaurantModel());
  const initData = async (result?: any) => {
    let resDetail = result;
    if (!result)
      resDetail = await getDetail()
    if (resDetail) {
      data.id = resDetail.id;
      data.name = resDetail.name;
      data.address!.address! = String(resDetail?.address)
      data.address!.district = {
        id: String(resDetail.district_id),
        name: resDetail.district
      }
      data.address!.province = {
        id: resDetail.province_id,
        name: resDetail.province
      }
      data.address!.ward = {
        id: resDetail.ward_id,
        name: resDetail.ward
      }
      data.location = {
        lat: +(resDetail.lat!),
        lng: +(resDetail.lng!)
      }
      data.name = resDetail.name
      data.note = resDetail.note
      // data.type = Number(resDetail.type)
      data.styles = resDetail.style || []
      data.conformity = resDetail.suitable || [];
      if (resDetail.type === 1) {
        data.open_time = moment(resDetail.open_time, "HH:mm:ss");
        data.end_time = moment(resDetail.close_time, "HH:mm:ss")
      }
      data.price = resDetail.price || 0
      data.phone = resDetail.phone_number
      data.website = resDetail.website
      data.isParking = resDetail.utilities && resDetail.utilities.indexOf(1) ? true : false
      data.exportVAT = resDetail.utilities && resDetail.utilities.indexOf(2) ? true : false
      data.images = resDetail.image_ids
    }
  };

  const getDetail = async () => {
    let res = await ContactAPI.detailAddressRestaurent(id);
    if (res.Status) {
      return res.Data.data;
    } else {
      console.log("erorr address: ", res.Message);
    }
    return undefined;
  };

  useEffect(() => {
    initData()
  }, [id])

  return {
    data: data,

  }
}
