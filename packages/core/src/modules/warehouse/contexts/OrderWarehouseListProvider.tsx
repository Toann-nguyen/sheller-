import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { ORDER_WAREHOUSE_STATUS } from '../../../based/servers'
import { IUser, OrderWarehouseModel } from '../../../models'
import { OrderWarehouseListUseCase } from '../usecase'

export class StatusFilterOrderType {
  @observable type!: StatusSortWarehouse;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class OrderWarehouseListContextType extends IBaseContextType<OrderWarehouseModel, FilterOrderWarehouseListType> {
}

export class FilterOrderWarehouseListType {
  @observable status?: string = [
    ORDER_WAREHOUSE_STATUS.STATUS_NEW,
    ORDER_WAREHOUSE_STATUS.STATUS_DRAFT,
    ORDER_WAREHOUSE_STATUS.STATUS_FINISHED,
    ORDER_WAREHOUSE_STATUS.STATUS_CANCELED,
  ].join(',');
  @observable order_by_id?: string;
  @observable users?: IUser[] = [];
  @observable created_by_id?: string;
  @observable include?: string = 'products';
  @observable users_created?: IUser[] = [];
  @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
  @observable types: StatusFilterOrderType[] = [{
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
}

export const OrderWarehouseListContext = React.createContext<OrderWarehouseListContextType | null>(null)

const OrderWarehouseListProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterOrderWarehouseListType, OrderWarehouseModel>(
    new FilterOrderWarehouseListType(),
    request
  )
  const [itemUpdate, setItemUpdate] = React.useState<OrderWarehouseModel>()
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterOrderWarehouseListType,
    index,
    pageSize
  ): Promise<{ count: number; list: OrderWarehouseModel[]; offset: number }> {
    const uc = new OrderWarehouseListUseCase()
    if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
      filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
    }
    else {
      filter[filter.types[1].type] = undefined;
    }

    return await uc.fetchInternal(
      {
        ...filter,
        [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
      },
      index,
      pageSize
    )
  }

  return <OrderWarehouseListContext.Provider value={{
    ...context,
    itemUpdate,
    setItemUpdate
  }}>
    {children}
  </OrderWarehouseListContext.Provider>
})
export { OrderWarehouseListProvider }

