import { IsEmail, IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import { createContext, useContext, useEffect, useState } from 'react';
import { ImagesProductModel } from '../../../based/servers';
import { ShippingAPI } from '../../../based/servers/api/shipping.api';
import { ResponseUseCase } from '../../../models';
import { ShippingPartnerContext, ShippingPartnerContextType } from './shipping-partner-provider';

export class CreateShippingPartnerObject {
  @IsString()
  @IsNotEmpty({ message: 'err_name' })
  name?: string

  @IsString()
  @IsNotEmpty({ message: 'err_owner_name' })
  owner_name?: string

  @IsString()
  @IsNotEmpty({ message: "err_business_code" })
  business_code?: string

  @IsString()
  @IsNotEmpty({ message: "err_tax_code" })
  tax_code?: string

  @IsString()
  @IsNotEmpty({ message: 'err_contact_name' })
  contact_name?: string

  @IsString()
  @IsNotEmpty({ message: 'err_phone_number' })
  @IsPhoneNumber("VN", { message: 'err_phone_number' })
  phone_number?: string

  @IsString()
  @IsNotEmpty({ message: 'err_email' })
  @IsEmail({}, { message: 'err_validate_email' })
  email?: string

  @IsString()
  @IsNotEmpty({ message: 'err_address' })
  address?: string
}



export type CreateShippingPartnerType = {
  data: DataCreateShippingPartnerType;
  onSubmit: () => Promise<any>;
  onClear: () => void
  onUpdate: () => Promise<any>;
}


export class DataCreateShippingPartnerType {
  @observable id?: number
  @observable code?: string = undefined
  @observable name?: string = undefined
  @observable owner_name?: string = undefined
  @observable business_code?: string = undefined
  @observable tax_code?: string = undefined
  @observable contact_name?: string = undefined
  @observable phone_number?: string = undefined
  @observable email?: string = undefined;
  @observable address?: string = undefined;
  @observable is_integrated?: number = 1
  @observable is_active?: string = "1"
  @observable image?: File = undefined;
  @observable images?: ImagesProductModel = undefined;
  @observable image_ids?: number[] = [];
  @observable preview?: File | string = undefined;
  constructor() {
    makeObservable(this)
  }
}

export const CreateShippingPartnerContext = createContext<CreateShippingPartnerType>({
  data: new DataCreateShippingPartnerType(),
  onClear: () => { },
  onSubmit: () => new Promise<any>(() => { }),
  onUpdate: () => { throw "" }
})

interface IProps {
  children: React.ReactNode
}

export const CreateShippingPartnerContextProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useProviderCreateShippingPartnerContext()
  return (
    <CreateShippingPartnerContext.Provider value={zoomUsValue}>{children}</CreateShippingPartnerContext.Provider>
  )
})

export function useCreateShippingPartnerContext(): CreateShippingPartnerType {
  return useContext(CreateShippingPartnerContext)
}

function useProviderCreateShippingPartnerContext(): CreateShippingPartnerType {
  const [data, setData] = useState<DataCreateShippingPartnerType>(new DataCreateShippingPartnerType())
  const { itemUpdate, setCreate, setItemUpdate } = useContext(ShippingPartnerContext) as ShippingPartnerContextType;
  if (data.is_integrated == undefined) {
    data.is_integrated == 1
  }
  const onClear = () => {
    setData(new DataCreateShippingPartnerType())
    // data.name = undefined
    // data.owner_name = undefined
    // data.business_code = undefined
    // data.tax_code = undefined
    // data.contact_name = undefined
    // data.phone_number = undefined
    // data.email = undefined
    // data.address = undefined
    // data.is_integrated = 1
    // data.image_ids = []


  }
  useEffect(() => {
    // onClear()
    if (itemUpdate?.id) {
      data.id = itemUpdate?.id
      data.name = itemUpdate?.name
      data.owner_name = itemUpdate?.owner_name
      data.business_code = itemUpdate?.business_code
      data.tax_code = itemUpdate?.tax_code
      data.contact_name = itemUpdate?.contact_name
      data.phone_number = itemUpdate?.phone_number
      data.email = itemUpdate?.email
      data.address = itemUpdate?.address
      data.is_integrated = itemUpdate?.is_integrated
      data.is_active = itemUpdate?.is_active
      data.image_ids = itemUpdate?.image_ids
    }
  }, [itemUpdate])

  const onSubmit = async (): Promise<any> => {


    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    let param = {
      name: data.name,
      owner_name: data.owner_name,
      business_code: data.business_code,
      tax_code: data.tax_code,
      contact_name: data.contact_name,
      phone_number: data.phone_number,
      email: data.email,
      address: data.address,
      is_integrated: data.is_integrated,
      is_active: data.is_active,
      image_ids: [data?.images?.id],
    }

    let resApi = await ShippingAPI.createShippingPartner(param);
    if (resApi.Status) {
      res.status = true;
      onClear()
      return res;
    }
    res.message = resApi.Message;
    return res;
  }

  const onUpdate = async (): Promise<any> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    let param = {
      name: data.name,
      owner_name: data.owner_name,
      business_code: data.business_code,
      tax_code: data.tax_code,
      contact_name: data.contact_name,
      phone_number: data.phone_number,
      email: data.email,
      address: data.address,
      is_integrated: data.is_integrated,
      image_ids: data.image_ids,
    }
    if (data?.images?.id) {
      param.image_ids = [data?.images?.id]
    }

    let resApi = await ShippingAPI.updateShippingPartner(itemUpdate?.id, param);
    if (resApi.Status) {
      res.status = true;
      onClear()
      setItemUpdate(undefined)
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;

  }

  return {
    onClear: onClear,
    data: data,
    onSubmit: onSubmit,
    onUpdate,
  }
}