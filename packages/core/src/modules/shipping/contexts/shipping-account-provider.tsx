import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortShipping, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { ShippingVendorAccountModel } from '../../../models'
import { ShippingAccountUseCase } from '../usecase/shipping-account-usecase'

class StatusFilterType {
  @observable type!: StatusSortShipping;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class ShippingAccountContextType extends IBaseContextType<ShippingVendorAccountModel, FilterShippingAccountType> { }

export class FilterShippingAccountType {
  @observable is_active?: number = 1
  @observable is_cod?: number = 1 // 1 or 0
  @observable ship_vendor_id?: string = undefined
  @observable sort?: string = '-' + StatusSortShipping.created_at // "+"/"-" +  StatusSortContact
  @observable types: StatusFilterType[] = [{
    type: StatusSortShipping.created_at,
    start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
    end: moment().endOf('month').format('DD-MM-YYYY'),
  }]
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const ShippingAccountContext = React.createContext<ShippingAccountContextType | null>(null)
const ShippingAccountProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterShippingAccountType, ShippingVendorAccountModel>(
    new FilterShippingAccountType(),
    request,
    deleteRequest
  )
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterShippingAccountType,
    index,
    pageSize
  ): Promise<{ count: number; list: ShippingVendorAccountModel[]; offset: number }> {
    const uc = new ShippingAccountUseCase()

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
    dataSelect: ShippingVendorAccountModel[]
  ): Promise<{ count: number; list: ShippingVendorAccountModel[]; offset: number }> {
    const uc = new ShippingAccountUseCase()
    let id_delete: (number | string | undefined)[] = []
    dataSelect.forEach((x) => {
      id_delete = [...id_delete, x.id]
    })
    return await uc.deleteInternal(id_delete)
  }

  return <ShippingAccountContext.Provider value={{ ...context }}>{children}</ShippingAccountContext.Provider>
});
export { ShippingAccountProvider }

