import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortShipping, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { PACKAGE_CALL_AUTO_PRORESS_STATUS } from '../../../models'
import { ShippingSheduleModel } from '../../../models/shipping-shedule-model'
import { ShippingsheduleeUseCase } from '../usecase'
import { OrderInShippingProcess } from './shipping-process-provider'

class StatusFilterType {
  @observable type!: StatusSortShipping;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class ShippingQuoteAutomationsContextType extends IBaseContextType<ShippingSheduleModel, FilterShippingQuoteAutomationsType> {
  dataOrder: DataOrderListInQuotingAutomations = new DataOrderListInQuotingAutomations()
}

export class DataOrderListInQuotingAutomations {
  @observable dataOrderList: OrderInShippingProcess[] = [];

  constructor() {
    makeObservable(this)
  }
}

class FilterShippingQuoteAutomationsType extends IContextFilter {
  @observable status?: PACKAGE_CALL_AUTO_PRORESS_STATUS[] = [
    PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IS_TAKING,
    PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IN_WAITING,
    PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FINISHED,
    PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FAIL,
    PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_CANCEL,
  ]

  @observable sort?: string = '-' + StatusSortShipping.created_at // "+"/"-" +  StatusSortContact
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
}
export const useShippingSheduleContext = () => {
  return React.useContext(ShippingQuoteAutomationsContext) as ShippingQuoteAutomationsContextType
}

export const ShippingQuoteAutomationsContext = React.createContext<ShippingQuoteAutomationsContextType | null>(null)
const ShippingQuoteAutomationsProvider = observer(({ children }: IProviderProps) => {

  const [dataOrder, setDataOrder] = React.useState<DataOrderListInQuotingAutomations>(new DataOrderListInQuotingAutomations())
  const context = useBaseContextProvider<FilterShippingQuoteAutomationsType, ShippingSheduleModel>(
    new FilterShippingQuoteAutomationsType(),
    request
  )

  React.useMemo(() => {

    let data: OrderInShippingProcess[] = [];
    context.data.forEach((item) => {
      let itemExist = data.find(x => x.id == item.order_info?.id);
      if (!itemExist) {
        let newOrder = Object.assign(new OrderInShippingProcess(), item.order_info);
        newOrder.shipping_address = item.shipping_address?.address_infor
        newOrder.warehouse_info = { id: item.warehouse_id, name: item.warehouse_name }
        newOrder.packageInCalling?.push(item)
        data.push(newOrder)
      } else {
        data.forEach(el => {
          if (el.id == item.order_info?.id)
            el.packageInCalling = [...el.packageInCalling || [], item]
        })
      }
    })
    if (dataOrder.dataOrderList.length == 0) {
      dataOrder.dataOrderList = data
    } else {
      dataOrder.dataOrderList.forEach((item, index) => {
        let itemExist = data.find(x => x.id == item.id);
        if (itemExist) {
          Object.assign(item, itemExist)
        }
      })
    }
  }, [context.data])

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  React.useEffect(() => {
    const interval = setInterval(() => {
      context.onRefreshCurentPage();
    }, 20000); // 3000 ms = 3 seconds

    return () => {
      clearInterval(interval); // Clear interval when component unmounts
    };
  }, [context]);

  async function request(
    filter: FilterShippingQuoteAutomationsType,
    index,
    pageSize
  ): Promise<{ count: number; list: ShippingSheduleModel[]; offset: number }> {
    const uc = new ShippingsheduleeUseCase()
    const newFilter = JSON.parse(JSON.stringify(filter));
    return await uc.fetchInternal(
      {
        ...newFilter,
        [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`
      },
      index,
      pageSize
    )
  }

  return <ShippingQuoteAutomationsContext.Provider value={{
    ...context,
    dataOrder,
  }}>
    {children}
  </ShippingQuoteAutomationsContext.Provider>
})
export { ShippingQuoteAutomationsProvider }

