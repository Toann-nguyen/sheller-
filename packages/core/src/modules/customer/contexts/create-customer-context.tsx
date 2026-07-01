import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsPhoneNumber, IsString, ValidateIf } from 'class-validator';
import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import "reflect-metadata";
import { CustomerAPI } from '../../../based/servers';
import { CustomerModel } from '../../../models';
import { ResponseUseCase } from '../../../models/response-usecase-model';

export class CreateCustomerObject {
  @IsString()
  @IsNotEmpty({ message: "err_name" })
  fullname?: string

  @IsString()
  @IsOptional()
  @IsEmail({}, { message: "err_validate_email" })
  email?: string;

  @IsString()
  @IsOptional()
  @IsPhoneNumber("VN", { message: "err_phone" })
  phone_number?: string;

  @IsNumber()
  gender?: number

  // @IsString()
  dob?: string

  @ValidateIf(o => o.type === 1)
  @IsOptional()
  company_name?: string;

  @IsOptional()
  @ValidateIf(o => o.type === 1)
  business_code?: string;

  @IsOptional()
  @ValidateIf(o => o.type === 1)
  company_address?: string;

  @IsOptional()
  @ValidateIf(o => o.type === 1)
  company_phone_number?: string;

  @IsOptional()
  @ValidateIf(o => o.type === 1)
  company_email?: string;

  // @IsNumber()
  language?: number

  @IsNumber()
  type?: number

  // @IsString()
  note?: string
}




export type CreateCustomerContextType = {
  data: CustomerModel
  onSubmit: () => Promise<any>
  onUpdate: () => Promise<any>
  onClear: () => void
  initDataUpdate: (itemUpdate: CustomerModel) => void
}

export const CreateCustomerContext = React.createContext<CreateCustomerContextType>({
  data: new CustomerModel(),
  onSubmit: () => new Promise<any>(() => { }),
  onUpdate: () => new Promise<any>(() => { }),
  onClear: () => { },
  initDataUpdate: (itemUpdate: CustomerModel) => { " " }
})

export function useCreateCustomerContext(): CreateCustomerContextType {
  return useContext(CreateCustomerContext)
}

interface IProps {
  children: React.ReactNode
}

export const CreateCustomerProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useProviderCreateCustomerContext()
  return <CreateCustomerContext.Provider value={zoomUsValue}>{children}</CreateCustomerContext.Provider>
})


function useProviderCreateCustomerContext(): CreateCustomerContextType {
  const [data, setData] = useState<CustomerModel>(new CustomerModel())

  const initDataUpdate = async (itemUpdate) => {
    Object.assign(data, new CustomerModel());
    data.id = itemUpdate.id;
    data.fullname = itemUpdate.fullname;
    data.email = itemUpdate.email;
    data.phone_number = itemUpdate.phone_number;
    data.note = itemUpdate.note;
    data.gender = itemUpdate.gender;
    data.language = itemUpdate.language;
    data.dob = itemUpdate.dob;
    data.type = itemUpdate.type;
    data.company_name = itemUpdate?.company?.company_name;
    data.business_code = itemUpdate?.company?.business_code;
    data.company_address = itemUpdate?.company?.company_address;
    data.company_phone_number = itemUpdate?.company?.company_phone_number;
    data.company_email = itemUpdate?.company?.company_email;

  }

  const onClear = () => {
    let dataTemp = new CustomerModel()
    Object.assign(data, dataTemp);
  }

  const onSubmit = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    let params = {
      fullname: data?.fullname,
      email: data?.email,
      phone_number: data?.phone_number,
      gender: data?.gender,
      language: data?.language,
      dob: data.dob ? moment(data.dob).format("YYYY-MM-DD") : undefined,
      type: data?.type,
      note: data?.note,
      company_name: data?.company_name,
      business_code: data?.business_code,
      company_address: data?.company_address,
      company_phone_number: data?.company_phone_number,
      company_email: data?.company_email,
    }

    let resUC = await CustomerAPI.createCustomer(params);
    if (resUC.Status) {
      res.status = true
      res.message = 'success_create_new_customer'
      onClear();
    } else {
      res.status = false
      res.message = resUC.Message
    }
    return res
  }

  const onUpdate = async (): Promise<any> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    if (data?.id) {
      let params = {
        id: data.id,
        fullname: data?.fullname,
        email: data?.email,
        phone_number: data?.phone_number,
        gender: data?.gender,
        language: data?.language,
        dob: data.dob ? moment(data.dob).format("YYYY-MM-DD") : undefined,
        type: data?.type,
        note: data?.note,
        company_name: data?.company_name,
        business_code: data?.business_code,
        company_address: data?.company_address,
        company_phone_number: data?.company_phone_number,
        company_email: data?.company_email,
      }
      let resUC = await CustomerAPI.updateCustomer(data.id, params);
      if (resUC.Status) {
        res.status = true
        res.message = 'success_update_customer'
        onClear();
      } else {
        res.status = false
        res.message = resUC.Message
      }
    }
    return res
  }

  return {
    data: data,
    onSubmit: onSubmit,
    onUpdate: onUpdate,
    onClear: onClear,
    initDataUpdate: initDataUpdate
  }
}
