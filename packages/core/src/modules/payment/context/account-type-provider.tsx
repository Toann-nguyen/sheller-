import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortAccountType, TYPE_DATE } from '../../../based/assets/static-data';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { PaymentsAPI } from '../../../based/servers/api/payments.api';
import { AccountTypeModel, STATUS_ACCOUNT_TYPE } from '../../../models/account-type-model';
import { AccountTypeUseCase } from '../usecase/account-type-usecase';


export class AccountTypeContextType extends IBaseContextType<AccountTypeModel, FilterAccountTypeType> {
  setDataUpdate?: (item: AccountTypeModel) => void;
  onUpdateActive!: (id, value) => void;
}
class StatusFilterType {
  @observable type!: StatusSortAccountType
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}
export class FilterAccountTypeType {
  @observable is_active?: STATUS_ACCOUNT_TYPE = STATUS_ACCOUNT_TYPE.ALL
  @observable sort?: string = '-' + StatusSortAccountType.created_at // "+"/"-" +  StatusSortContact
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const AccountTypeContext = React.createContext<AccountTypeContextType | null>(null)
const AccountTypeProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterAccountTypeType, AccountTypeModel>(
    new FilterAccountTypeType(),
    request,
    deleteRequest
  )

  const [itemUpdate, setItemUpdate] = React.useState<AccountTypeModel>()
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterAccountTypeType,
    index,
    pageSize
  ): Promise<{ count: number; list: AccountTypeModel[]; offset: number }> {
    const uc = new AccountTypeUseCase()
  
    return await uc.fetchInternal(
      {
        ...filter,
        is_active: filter.is_active != 2 ? filter.is_active : undefined,
      },
      index,
      pageSize
    )
  }

  async function deleteRequest(
    dataSelect: AccountTypeModel[]
  ): Promise<{ count: number; list: AccountTypeModel[]; offset: number }> {
    const uc = new AccountTypeUseCase()
    let id_delete: (number | string | undefined)[] = []
    dataSelect.forEach((x) => {
      id_delete = [...id_delete, x.id]
    })
    return await uc.deleteInternal(id_delete)
  }
  const onUpdateActive = async (id, value): Promise<any> => {
    let res = {
      status: false,
      data: undefined,
      message: "",
    }

    let param = {
      is_active: value
    }

    let resApi = await PaymentsAPI.updateAccountType(id, param)
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
  }
  return <AccountTypeContext.Provider value={{
    ...context,
    itemUpdate,
    setItemUpdate,
    onUpdateActive,
  }}
  >
    {children}
  </AccountTypeContext.Provider>
});
export { AccountTypeProvider };

