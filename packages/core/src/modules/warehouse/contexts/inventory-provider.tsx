import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { INVENTORY_REASON_TYPE, IUser, InventoryListModel } from '../../../models'
import { InventoryUsecase } from '../usecase/inventory-usecase'
import { useManagementInventoryWarehousesContext } from './management-inventory-state-context'

export class InventoryFilterType {
  @observable type!: StatusSortWarehouse;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class InventoryContextType extends IBaseContextType<InventoryListModel, FilterInventoryType> {
}

export class FilterInventoryType {
  @observable checker_id?: string = undefined;
  @observable users?: IUser[] = [];
  @observable status?: string = '1,2,3,4,5';
  @observable checking_by?: IUser[] = [];
  @observable reason_type?: number;
  @observable users_created?: IUser[] = []
  @observable created_by_id?: string = undefined
  @observable users_checked?: IUser[] = []
  @observable checking_by_user_id?: string = undefined

  @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
  @observable types: InventoryFilterType[] = [{
    type: StatusSortWarehouse.created_at,
    start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
    end: moment().endOf('month').format('DD-MM-YYYY'),
  },
  {
    type: StatusSortWarehouse.callback_at,
    start: moment().add('year', -2).format('DD-MM-YYYY'),
    end: moment().add('year', 2).format('DD-MM-YYYY'),
    typeTime: TYPE_DATE.ALL
  },
  ]
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
  type?: INVENTORY_REASON_TYPE
}

export const InventoryContext = React.createContext<InventoryContextType | null>(null)
const InventoryProvider = observer(({ children, type }: IProviderProps) => {
  const managerContext = useManagementInventoryWarehousesContext()
  const context = useBaseContextProvider<FilterInventoryType, InventoryListModel>(
    new FilterInventoryType(),
    request
  )

  React.useEffect(() => {
    context.onRefresh()
  }, [managerContext.filter?.start, managerContext.filter?.end]);

  React.useEffect(() => {
    if (managerContext.isRefreshing) {
      context.onRefresh()
    }
  }, [managerContext.isRefreshing])

  async function request(
    filterSort: FilterInventoryType,
    index,
    pageSize
  ): Promise<{ count: number; list: InventoryListModel[]; offset: number }> {
    const uc = new InventoryUsecase()
    const newFilter = JSON.parse(JSON.stringify(filterSort));
    if (type == INVENTORY_REASON_TYPE.ALL) {
      newFilter.reason_type = undefined
    } else {
      newFilter.reason_type = type
    }
    if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
      newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(',')}${newFilter.types[1].end}`
    } else {
      newFilter[newFilter.types[1].type] = undefined
    }
    return await uc.fetchInternal(
      {
        ...newFilter,
        [StatusSortWarehouse.created_at]: `${managerContext.filter?.start}${String(",")}${managerContext.filter?.end}`,
      },
      index,
      pageSize
    )
  }


  return <InventoryContext.Provider value={{
    ...context,
  }}>
    {children}
  </InventoryContext.Provider>
})
export { InventoryProvider }

