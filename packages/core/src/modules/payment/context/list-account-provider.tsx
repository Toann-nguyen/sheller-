import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortListAccount, TYPE_DATE } from '../../../based/assets/static-data';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { PaymentsAPI } from '../../../based/servers';
import { ACCOUNT_TYPE, ListAccountModel, STATUS_LIST_ACCOUNT } from '../../../models/list-account-model';
import { ListAccountUseCase } from '../usecase/list-account-usecase';

export class ListAccountContextType extends IBaseContextType<ListAccountModel, FilterListAccount> {
  setDataUpdate?: (item: ListAccountModel) => void;
  onUpdateDefault!: (id, value) => void;
  onUpdateActive!: (id, value) => Promise<any>;
}
class StatusFilterType {
  @observable type!: StatusSortListAccount
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  // @observable sort?: string = '-created_at' 

  constructor() {
    makeObservable(this)
  }
}
export class FilterListAccount {
  @observable is_active: STATUS_LIST_ACCOUNT[] =  [
    STATUS_LIST_ACCOUNT.ACTIVE,
    STATUS_LIST_ACCOUNT.LOCK,
]
  @observable sort?: string = '-' + StatusSortListAccount.created_at // "+"/"-" +  StatusSortContact
  @observable account_type_id: ACCOUNT_TYPE[] = [
    ACCOUNT_TYPE.COMPANY,
    ACCOUNT_TYPE.PERSONAL,
  ];
  @observable types: StatusFilterType[] = [
    {
      type: StatusSortListAccount.created_at,
      start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
      end: moment().endOf('month').format('DD-MM-YYYY'),
    },
    {
      type: StatusSortListAccount.callback_at,
      start: moment().add('year', -2).format('DD-MM-YYYY'),
      end: moment().add('year', 2).format('DD-MM-YYYY'),
      typeTime: TYPE_DATE.ALL
    }
  ]
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const ListAccountContext = React.createContext<ListAccountContextType | null>(null)
const ListAccountProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterListAccount, ListAccountModel>(
    new FilterListAccount(),
    request,
    deleteRequest
  )

  const [itemUpdate, setItemUpdate] = React.useState<ListAccountModel>()
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterListAccount,
    index,
    pageSize
  ): Promise<{ count: number; list: ListAccountModel[]; offset: number }> {
    const uc = new ListAccountUseCase()
    if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
      filter[filter.types[1].type] = `${filter.types[1].start}${String(',')}${filter.types[1].end}`
    } else {
      filter[filter.types[1].type] = undefined
    }

    return await uc.fetchInternal(
      {
        ...filter,
        [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`
      },
      index,
      pageSize
    )
  }

  async function deleteRequest(
    dataSelect: ListAccountModel[]
  ): Promise<{ count: number; list: ListAccountModel[]; offset: number }> {
    const uc = new ListAccountUseCase()
    let id_delete: (number | string | undefined)[] = []
    dataSelect.forEach((x) => {
      id_delete = [...id_delete, x.id]
    })
    return await uc.deleteInternal(id_delete)
  }
  const onUpdateDefault = async (id, value): Promise<any> => {
    let res = {
      status: false,
      data: undefined,
      message: "",
    }

    let param = {
      is_default: value
    }

    let resApi = await PaymentsAPI.updateListAccount(id, param)
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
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

    let resApi = await PaymentsAPI.updateListAccount(id, param)
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
  }
  return <ListAccountContext.Provider value={{
    ...context,
    itemUpdate,
    setItemUpdate,
    onUpdateDefault,
    onUpdateActive,
  }}
  >
    {children}
  </ListAccountContext.Provider>
});
export { ListAccountProvider };

