import { makeObservable, observable, runInAction } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useManagementBillOfLadingContext } from '..'
import { StatusSortShipping, StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { BILL_OF_LADING_TYPE, ShippingPartnerModel } from '../../../models'
import { Warehouse2UseCase } from '../../warehouse/usecase/warehouse2-usecase'

class StatusFilterType {
  @observable type!: StatusSortShipping;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class BillOfLadingContextType extends IBaseContextType<any, FilterBillOfLadingType> {
  onAddDataFromCreate!: (value) => void;
}

export class FilterBillOfLadingType extends IContextFilter {
  @observable shipping_partner?: ShippingPartnerModel[] = []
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
  type: BILL_OF_LADING_TYPE
}

export const BillOfLadingContext = React.createContext<BillOfLadingContextType | null>(null)
const BillOfLadingProvider = observer(({ children, type }: IProviderProps) => {
  const { isRefreshing, filter: filterDate, } = useManagementBillOfLadingContext()
  const context = useBaseContextProvider<FilterBillOfLadingType, any>(
    new FilterBillOfLadingType(),
    request
  )
  const onAddDataFromCreate = (item) => {
    runInAction(() => {
      context.data = [item, ...context.data];
    })
  }

  React.useEffect(() => {
    if (isRefreshing) {
      context.onRefresh()
    }
  }, [isRefreshing])

  React.useEffect(() => {
    context.onRefresh()
  }, [filterDate?.start, filterDate?.end])

  async function request(
    filter: FilterBillOfLadingType,
    index,
    pageSize
  ): Promise<{ count: number; list: any[]; offset: number }> {
    const uc = new Warehouse2UseCase()
    const newFilter = JSON.parse(JSON.stringify(filter));

    if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
      newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(",")}${newFilter.types[1].end}`
    }
    else {
      newFilter[newFilter.types[1].type] = undefined;
    }

    if (type == BILL_OF_LADING_TYPE.ALL) {
      newFilter.reason_type = type
    }
    if (newFilter.status) {
      newFilter.status = newFilter.status.join(",") as any;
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

  return <BillOfLadingContext.Provider value={{
    ...context,
    onAddDataFromCreate,
  }}>
    {children}
  </BillOfLadingContext.Provider>
})
export { BillOfLadingProvider }

