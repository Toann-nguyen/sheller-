import { makeAutoObservable, observable, runInAction } from 'mobx';
import { observer } from 'mobx-react';
import { createContext, useContext, useEffect, useState } from 'react';
import { PaymentsAPI } from '../../../based/servers';
import { ResponseUseCase, STATUS_ACCOUNT_TYPE } from '../../../models';
import { AccountTypeContext, AccountTypeContextType } from './account-type-provider';

export type CreateAccountTypeType = {
  data: DataAccountTypeType;
  onSubmit: () => Promise<any>;
  onClear: () => void
  onUpdate: () => Promise<any>;
  setCreate: (value: boolean) => void
}


export class DataAccountTypeType {
  @observable id?: number
  @observable is_active?: STATUS_ACCOUNT_TYPE = STATUS_ACCOUNT_TYPE.ACTIVE
  @observable name?: string = undefined
  @observable error_name?: string = undefined
  @observable description?: string = undefined
  @observable error_code?: string = undefined
  constructor() {
    makeAutoObservable(this)
  }
}

export const CreateAccountTypeContext = createContext<CreateAccountTypeType>({
  data: new DataAccountTypeType(),
  onClear: () => { },
  onSubmit: () => new Promise<any>(() => { }),
  onUpdate: () => { throw "" },
  setCreate: () => { }
})

interface IProps {
  children: React.ReactNode
}

export const CreateAccountTypeContextProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useCreateAccountTypeProviderContext()
  return (
    <CreateAccountTypeContext.Provider value={zoomUsValue}>{children}</CreateAccountTypeContext.Provider>
  )
})

export function useCreateAccountTypeContext(): CreateAccountTypeType {
  return useContext(CreateAccountTypeContext)
}

function useCreateAccountTypeProviderContext(): CreateAccountTypeType {
  const [data, setData] = useState<DataAccountTypeType>(new DataAccountTypeType())
  const { itemUpdate, setCreate, setItemUpdate } = useContext(AccountTypeContext) as AccountTypeContextType;
  const onClear = () => {
    setData(new DataAccountTypeType())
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
    console.log("param get: ", param);
    let resApi = await PaymentsAPI.createAccountType(param);
    if (resApi.Status) {
      res.message = resApi.Message;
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

    let resApi = await PaymentsAPI.updateAccountType(itemUpdate?.id, param);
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