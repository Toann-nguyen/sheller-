import { makeAutoObservable, observable, runInAction } from 'mobx';
import { observer } from 'mobx-react';
import { createContext, useContext, useEffect, useState } from 'react';
import { PaymentsAPI } from '../../../based/servers';
import { ResponseUseCase, STATUS_PAYMENT_METHOD } from '../../../models';
import { PaymentMethodContext, PaymentMethodContextType } from './payment-method-provider';

export type CreatePaymentMethodType = {
  data: DataPaymentMethodType;
  onSubmit: () => Promise<any>;
  onClear: () => void
  onUpdate: () => Promise<any>;
  setCreate: (value: boolean) => void
}


export class DataPaymentMethodType {
  @observable id?: number
  @observable is_active?: STATUS_PAYMENT_METHOD = STATUS_PAYMENT_METHOD.ACTIVE
  @observable name?: string = undefined
  @observable error_name?: string = undefined
  @observable description?: string = undefined
  constructor() {
    makeAutoObservable(this)
  }
}

export const CreatePaymentMethodContext = createContext<CreatePaymentMethodType>({
  data: new DataPaymentMethodType(),
  onClear: () => { },
  onSubmit: () => new Promise<any>(() => { }),
  onUpdate: () => { throw "" },
  setCreate: () => { }
})

interface IProps {
  children: React.ReactNode
}

export const CreatePaymentMethodContextProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useCreatePaymentMethodProviderContext()
  return (
    <CreatePaymentMethodContext.Provider value={zoomUsValue}>{children}</CreatePaymentMethodContext.Provider>
  )
})

export function useCreatePaymentMethodContext(): CreatePaymentMethodType {
  return useContext(CreatePaymentMethodContext)
}

function useCreatePaymentMethodProviderContext(): CreatePaymentMethodType {
  const [data, setData] = useState<DataPaymentMethodType>(new DataPaymentMethodType())
  const { itemUpdate, setCreate, setItemUpdate } = useContext(PaymentMethodContext) as PaymentMethodContextType;
  const onClear = () => {
    setData(new DataPaymentMethodType())
  }
  useEffect(() => {
    runInAction(() => {
      data.id = itemUpdate?.id,
        data.name = itemUpdate?.name,
        data.is_active = itemUpdate?.is_active,
        data.description = itemUpdate?.description
    })
  }, [itemUpdate])

  const onSubmit = async (): Promise<any> => {

    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    let param = {
      id: data.id,
      name: data.name,
      description: data.description,
      is_active: data.is_active,
    }
    let resApi = await PaymentsAPI.createPaymentMethod(param);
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
      id: data.id,
      name: data.name,
      description: data.description,
      is_active: data.is_active,
    }

    let resApi = await PaymentsAPI.updatePaymentMethod(itemUpdate?.id, param);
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
    setCreate
  }
}