import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { ShippingProcessStatusUsecase, useManagementShippingProcessContext } from '..'
import { StatusSortShipping, StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { IOrder, PackageTransportModelExtend } from '../../../based/servers'
import { IWarehouseAddress, SHIPPING_PROCESSING_TYPE, ShippingPartnerModel } from '../../../models'
import { ShippingSheduleModel } from '../../../models/shipping-shedule-model'

class StatusFilterType {
  @observable type!: StatusSortShipping;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class OrderInShippingProcess extends IOrder {
  @observable packages: PackageTransportModelExtend[] = []
  @observable packageInCalling?: ShippingSheduleModel[] = []
  constructor() {
    super()
    makeObservable(this)
  }

  get TotalEstimateQuantitativeShippingFee() {
    let result = 0
    if (this.packages.length > 0) {
      result = this.packages.reduce((acc, curr) => acc = acc + Number(curr.ets_fee), 0)
    }
    return result
  }
  get TotalRealShippingFee() {
    let result = 0
    if (this.packages.length > 0) {
      result = this.packages.reduce((acc, curr) => acc = acc + Number(curr.real_fee), 0)
    }
    return result
  }

  get TotalShippingProfit() {
    return this.TotalRealShippingFee - this.TotalEstimateQuantitativeShippingFee
  }
}

export class ShippingProcessContextType extends IBaseContextType<PackageTransportModelExtend, FilterShippingProcessType> {
  dataOrderList: OrderInShippingProcess[] = [];
  @observable isSwitchPackageViewMode: boolean = true
  onChangePackageViewMode!: (value: boolean) => void

  constructor() {
    super()
    makeObservable(this)
  }
}

export class FilterShippingProcessType extends IContextFilter {
  @observable shipping_partner?: ShippingPartnerModel[] = []
  @observable ship_vendor_code?: string = undefined
  @observable warehouse_id?: string = undefined
  @observable warehouse?: IWarehouseAddress[] = [];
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
  type: SHIPPING_PROCESSING_TYPE
}

export const ShippingProcessContext = React.createContext<ShippingProcessContextType | null>(null)
const ShippingProcessProvider = observer(({ children, type }: IProviderProps) => {
  const { isRefreshing, filter: filterDate, dataShippingProcess } = useManagementShippingProcessContext()
  const [isSwitchPackageViewMode, setSwitchPackageViewMode] = React.useState(true)
  const context = useBaseContextProvider<FilterShippingProcessType, PackageTransportModelExtend>(
    new FilterShippingProcessType(),
    request
  )

  const onChangePackageViewMode = (value: boolean) => {
    setSwitchPackageViewMode(value)
  }



  const dataOrderList = React.useMemo(() => {
    let data: OrderInShippingProcess[] = [];
    context.data.forEach((item) => {
      let itemExist = data.find(x => x.code === item.order_info?.code);
      if (!itemExist) {
        let newOrder = Object.assign(new OrderInShippingProcess(), item.order_info);
        newOrder.shipping_address = item.shipping_address
        newOrder.warehouse_info = item.warehouse
        newOrder.packages?.push(item)
        data.push(newOrder)
      } else {
        data.forEach(el => {
          if (el.code == item.order_info?.code)
            el.packages = [...el.packages || [], item]
        })
      }
    })
    return data;
  }, [context.data])

  React.useMemo(() => {
    dataShippingProcess.dataPackage = context.data
    dataShippingProcess.dataPackage = dataShippingProcess.dataPackage.map(el => {
      el.new_status = el.status as any,
        el.new_transport_code = el.transport_code
      el.new_fee = el.real_fee
      return el
    })
  }, [context.data])

  React.useEffect(() => {
    if (isRefreshing) {
      context.onRefresh()
    }
  }, [isRefreshing])

  React.useEffect(() => {
    context.onRefresh()
  }, [filterDate?.start, filterDate?.end])

  async function request(
    filter: FilterShippingProcessType,
    index,
    pageSize
  ): Promise<{ count: number; list: PackageTransportModelExtend[]; offset: number }> {
    const uc = new ShippingProcessStatusUsecase()
    const newFilter = JSON.parse(JSON.stringify(filter));

    if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
      newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(",")}${newFilter.types[1].end}`
    }
    else {
      newFilter[newFilter.types[1].type] = undefined;
    }

    if (type == SHIPPING_PROCESSING_TYPE.ALL) {
      newFilter.status = null
    }
    if (type != SHIPPING_PROCESSING_TYPE.ALL) {
      newFilter.status = type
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

  return <ShippingProcessContext.Provider value={{
    ...context,
    dataOrderList,
    isSwitchPackageViewMode,
    onChangePackageViewMode
  }}>
    {children}
  </ShippingProcessContext.Provider>
})
export { ShippingProcessProvider }

