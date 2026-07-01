import { IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { makeAutoObservable, observable, runInAction } from 'mobx';
import { observer } from 'mobx-react';
import { createContext, useContext, useEffect, useState } from 'react';
import { PaymentsAPI } from '../../../based/servers';
import { AccountTypeModel, BanksModel, PaymentMethodModel, ResponseUseCase, STATUS_LIST_ACCOUNT } from '../../../models';
import { ListAccountContext, ListAccountContextType } from './list-account-provider';
export class ValidateInforAccount {
  @IsString()
  @IsNotEmpty({ message: "err_name" })
  number?: string;

  @ValidateNested()
  @IsNotEmpty({ message: "err_bank" })
  banks?: BanksModel;

  @ValidateNested()
  @IsNotEmpty({ message: "err_type_account" })
  account_type?: AccountTypeModel;

  @ValidateNested()
  @IsNotEmpty({ message: "err_payment_method" })
  payment_methods?: PaymentMethodModel[];


  @IsString()
  @IsNotEmpty({ message: "err_account_owner" })
  owner?: string;
}

export type CreateListAccountType = {
  data: DataListAccountType;
  onSubmit: () => Promise<any>;
  onClear: () => void
  onUpdate: () => Promise<any>;
  setCreate: (value: boolean) => void
}

export class DataListAccountType {
  @observable id?: number
  @observable is_active?: STATUS_LIST_ACCOUNT = STATUS_LIST_ACCOUNT.ACTIVE
  @observable number?: string = undefined
  @observable description?: string = undefined
  @observable banks?: BanksModel = new BanksModel();
  @observable owner?: string = undefined;
  @observable account_type?: AccountTypeModel = new AccountTypeModel();
  @observable payment_methods?: PaymentMethodModel[] = [];
  @observable is_default?: boolean = false;
  @observable bank_logo?: string = undefined;
  constructor() {
    makeAutoObservable(this)
  }
}

export const CreateListAccountContext = createContext<CreateListAccountType>({
  data: new DataListAccountType(),
  onClear: () => { },
  onSubmit: () => new Promise<any>(() => { }),
  onUpdate: () => { throw "" },
  setCreate: () => { }
})

interface IProps {
  children: React.ReactNode
}

export const CreateListAccountContextProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useCreateListAccountProviderContext()
  return (
    <CreateListAccountContext.Provider value={zoomUsValue}>{children}</CreateListAccountContext.Provider>
  )
})

export function useCreateListAccountContext(): CreateListAccountType {
  return useContext(CreateListAccountContext)
}

function useCreateListAccountProviderContext(): CreateListAccountType {
  const [data, setData] = useState<DataListAccountType>(new DataListAccountType())
  const { itemUpdate, setCreate, setItemUpdate } = useContext(ListAccountContext) as ListAccountContextType;
  const onClear = () => {
    setData(new DataListAccountType())
  }
  useEffect(() => {
    runInAction(() => {
      data.id = itemUpdate?.id;
      data.number = itemUpdate?.number;
      data.is_active = itemUpdate?.is_active;
      data.description = itemUpdate?.description;
      data.owner = itemUpdate?.owner;
      let bank: BanksModel = {
        name: itemUpdate?.bank_name,
        bin: itemUpdate?.bank_bin,
      }
      data.banks = bank;
      data.is_default = itemUpdate?.is_default === 1 ? true : false;
      data.payment_methods = itemUpdate?.payment_methods!.map((item, index) => {
        let method = new PaymentMethodModel();
        method.name = item.text;
        method.id = item.id
        return method
      })
      let type: AccountTypeModel = {
        id: itemUpdate?.account_type?.id,
        name: itemUpdate?.account_type?.text
      }
      data.account_type = type
      data.bank_logo = itemUpdate?.bank_logo
    })
  }, [itemUpdate])

  const onSubmit = async (): Promise<any> => {

    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    let dataMethod = data.payment_methods!.map(item => {
      let p = new PaymentMethodModel();
      return p.id = item.id
    })

    let param = {
      number: data.number,
      description: data.description,
      is_active: data.is_active,
      is_default: data.is_default == true ? 1 : 0,
      owner: data.owner,
      bank_name: data.banks?.name,
      bank_bin: data.banks?.bin,
      account_type_id: data.account_type?.id,
      payment_method_ids: dataMethod,
      bank_logo: data.banks?.logo
    }
    let resApi = await PaymentsAPI.createListAccount(param);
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
      number: data.number,
      description: data.description,
      is_active: data.is_active,
      is_default: data.is_default == true ? 1 : 0,
      owner: data.owner,
      bank_name: data.banks!.name,
      bank_bin: data.banks?.bin,
      account_type_id: data.account_type?.id,
      payment_method_ids: data.payment_methods!.map(item => {
        let p = new PaymentMethodModel();
        return p.id = item.id
      }),
      bank_logo: data.banks?.logo,
    }

    let resApi = await PaymentsAPI.updateListAccount(itemUpdate?.id, param);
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