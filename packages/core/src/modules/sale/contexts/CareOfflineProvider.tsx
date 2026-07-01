import { observer } from 'mobx-react';
import * as React from 'react';
import { CARE_FOR_TYPE, CARE_TYPE, ContactAPI, DataCareOffline } from '../../../based/servers';
import { ContactModel, CustomerModel, ResponseUseCase } from '../../../models';

export class CareOfflineContextType {
  data!: DataCareOffline;
  address?: any;
  setAddress!: (value) => void;
  onCreateCareOffline!: () => Promise<ResponseUseCase<any>>;
}

export const CareOfflineContext = React.createContext<CareOfflineContextType>({
  data: new DataCareOffline(),
  address: undefined,
  setAddress: () => { },
  onCreateCareOffline: () => { throw "" }

})

export function useProviderCareOfflineContext(): CareOfflineContextType {
  return React.useContext(CareOfflineContext)
}

interface IProviderProps {
  children: React.ReactNode;
  detail?: ContactModel;
  customer?: CustomerModel;
}

export const CareOfflineContactProvider = observer(({ children, detail, customer }: IProviderProps) => {
  // let data = useCareOffline();
  const [data, setData] = React.useState<DataCareOffline>(new DataCareOffline());
  const [address, setAddress] = React.useState();
  const context = useProviderCareOfflineContext();

  const onCreateCareOffline = async () => {
    let resUC: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }
    let param: any = {
      customer_id: customer?.id,
      lead_id: detail?.id,
      care_for_type: customer?.id ? CARE_FOR_TYPE.CUSTOMER : CARE_FOR_TYPE.LEAD,
      care_type_id: CARE_TYPE.CARE_OFFLINE,
      purpose: data.purpose,
      care_data: {
        care_offline_data: {
          purpose: data.purpose,
          time: data.time?.format('HH:mm'),
          date: data.date?.format('YYYY-MM-DD'),
          address: {
            province: data.address?.province.name,
            district: data.address?.district.name,
            ward: data.address?.ward.name,
            address: data.address?.address,
            province_gso_id: data.address?.province.gso_id,
            district_gso_id: data.address?.district.gso_id,
            ward_gso_id: data.address?.ward.gso_id,
          },
          address_type: data.address_type,
          status: data.status ? 1 : 0,
          coordinates: data.coordinates,
          media: data.media
        },
        content_in_call: data.content_in_call
      },
      todo: data.todo
    }

    const res = await ContactAPI.care(param)
    if (res.Status) {
      resUC.message = "care_offline_done";
      resUC.status = true;
      let newData = new DataCareOffline();
      Object.assign(data, newData);
      return resUC
    } else {
      resUC.message = res.Message;
      resUC.status = false;
      return resUC;
    }

  }


  return (
    <CareOfflineContext.Provider
      value={{
        ...context,
        data: data,
        address,
        setAddress,
        onCreateCareOffline,
      }}
    >
      {children}
    </CareOfflineContext.Provider>
  )
})