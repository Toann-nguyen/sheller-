import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useManagementShippingQuotesContext } from '..'
import { StatusSortShipping, StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { PackageTransportModelExtend } from '../../../based/servers'
import { IWarehouseAddress, PACKGE_STATUS, QUOTING_TYPE } from '../../../models'
import { ShippingQuotingUseCase } from '../usecase/shipping-qouting-usecase'

class StatusFilterType {
  @observable type!: StatusSortShipping;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class ShippingQuotesContextType extends IBaseContextType<PackageTransportModelExtend, FilterShippingQuotesType> {
  onInitData!: () => void
}

export class FilterShippingQuotesType extends IContextFilter {
  @observable province_gso_id?: string[] = []
  @observable status?: PACKGE_STATUS = PACKGE_STATUS.STATUS_FINISHED
  @observable reason_type?: number = QUOTING_TYPE.NOT_QUOTE
  @observable to_warehouse_id?: string = undefined
  @observable warehouse?: IWarehouseAddress[] = [];
  // @observable service_type?: number = SHIPPING_SERVICE_TYPE.NORMAL
  @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
  @observable types: StatusFilterType[] = [{
    type: StatusSortShipping.created_at,
    start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
    end: moment().endOf('month').format('DD-MM-YYYY'),
  },
  {
    type: StatusSortShipping.callback_at,
    start: moment().add('year', -2).format('DD-MM-YYYY'),
    end: moment().add('year', 2).format('DD-MM-YYYY'),
    typeTime: TYPE_DATE.ALL
  },

  ]
  constructor() {
    super()
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
  type: QUOTING_TYPE
}

export const ShippingQuotesContext = React.createContext<ShippingQuotesContextType | null>(null)
const ShippingQuotesProvider = observer(({ children, type }: IProviderProps) => {
  const { isRefreshing, filter: filterDate, dataShippingQuotes, isActiveInit, } = useManagementShippingQuotesContext()
  const context = useBaseContextProvider<FilterShippingQuotesType, PackageTransportModelExtend>(
    new FilterShippingQuotesType(),
    request
  )
  React.useEffect(() => {
    if (context.data.length > 0) {
      if (dataShippingQuotes.dataPackage.length == 0) {
        dataShippingQuotes.dataPackage = context.data
      }
      if (dataShippingQuotes.dataPackage.length > 0) {
        dataShippingQuotes.dataPackage.forEach(el => {
          let itemExist = context.data?.find(x => x.id == el.id);
          Object.assign(el, itemExist)
          el.transport_estimate_fees.forEach(item => item.feeToCampare = item.total_fee)
        })
      }
    } else {
      dataShippingQuotes.dataPackage = []
    }
  }, [context.data])

  const onInitData = async () => {
    let res = await request(
      context.filter,
      context.indexPage,
      context.pageSize
    )
    if (res.list.length > 0) {
      dataShippingQuotes.dataPackage = JSON.parse(JSON.stringify(res.list));
    }
  }

  React.useEffect(() => {
    if (isActiveInit) {
      context.onRefresh()
    }
  }, [isActiveInit])

  React.useEffect(() => {
    if (isRefreshing) {
      context.onRefresh()
    }
  }, [isRefreshing])

  React.useEffect(() => {
    const interval = setInterval(() => {
      context.onRefreshCurentPage();
    }, 20000); // 3000 ms = 3 seconds
    if (type == QUOTING_TYPE.HAS_QUOTE) {
      clearInterval(interval); // Clear interval when component unmounts
    }

    return () => {
      clearInterval(interval); // Clear interval when component unmounts
    };

  }, [context]);

  React.useEffect(() => {
    context.onRefresh()
  }, [filterDate?.start, filterDate?.end])

  async function request(
    filter: FilterShippingQuotesType,
    index,
    pageSize
  ): Promise<{ count: number; list: PackageTransportModelExtend[]; offset: number }> {
    const uc = new ShippingQuotingUseCase()
    const newFilter = JSON.parse(JSON.stringify(filter));


    if (newFilter.province_gso_id) {
      newFilter.province_gso_id = newFilter.province_gso_id.join(",") as any;
    }

    if (type == QUOTING_TYPE.ALL) {
      newFilter.reason_type = ""
    } else {
      newFilter.reason_type = type
    }

    return await uc.fetchInternal(
      {
        ...newFilter,
        [newFilter.types[0].type]: `${filterDate?.start}${String(",")}${filterDate?.end}`,
      },
      index,
      pageSize
    )
  }

  return <ShippingQuotesContext.Provider value={{
    ...context,
    onInitData,
  }}>
    {children}
  </ShippingQuotesContext.Provider>
})
export { ShippingQuotesProvider }

