import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusSortShipping } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { ContactModel } from '../../../models'
import { ShippingPartnerUseCase } from '../usecase'

export class ShippingPartnerContextType extends IBaseContextType<ContactModel, FilterShippingPartnerType> {
  dataUpdate?: any
  setDataUpdate?: (item: any) => void;
}

export class FilterShippingPartnerType {
  @observable status?: 'integrated' | 'not_integrated_yet'
  @observable sort?: string = '-' + StatusSortShipping.created_at // "+"/"-" +  StatusSortContact
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const ShippingPartnerContext = React.createContext<ShippingPartnerContextType | null>(null)
const ShippingPartnerProvider = observer(({ children }: IProviderProps) => {
  const [dataUpdate, setDataUpdate] = React.useState<any>()
  const context = useBaseContextProvider<FilterShippingPartnerType, ContactModel>(
    new FilterShippingPartnerType(),
    request, deleteRequest
  )
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterShippingPartnerType,
    index,
    pageSize
  ): Promise<{ count: number; list: ContactModel[]; offset: number }> {
    const uc = new ShippingPartnerUseCase()

    return await uc.fetchInternal(
      {
        ...filter
      },
      index,
      pageSize
    )
  }

  async function deleteRequest(
    dataSelect: ContactModel[]
  ): Promise<{ count: number; list: ContactModel[]; offset: number }> {
    const uc = new ShippingPartnerUseCase()
    let id_delete: (number | string | undefined)[] = []
    dataSelect.forEach((x) => {
      id_delete = [...id_delete, x.id]
    })
    return await uc.deleteInternal(id_delete)
  }

  return <ShippingPartnerContext.Provider value={{ ...context, dataUpdate, setDataUpdate}}>{children}</ShippingPartnerContext.Provider>
})
export { ShippingPartnerProvider }
