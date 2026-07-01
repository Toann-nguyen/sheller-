import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusAdvance } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { IPOSCreate } from '../../../based/servers'
import { AddressPOSUseCase } from '../usecase/address-pos-usecase'

export class AddressPOSContextType extends IBaseContextType<IPOSCreate, FilterAddressPOSType> {
}

export class FilterAddressPOSType {
  @observable is_active?: 0 | 1 = 1;
  @observable sort?: string = '-' + StatusAdvance.created_at // "+"/"-" +  StatusSortContact
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const AddressPOSContext = React.createContext<AddressPOSContextType | null>(null)
const AddressPOSProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterAddressPOSType, IPOSCreate>(new FilterAddressPOSType(), request)
  const [itemUpdate, setItemUpdate] = React.useState<IPOSCreate>()
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterAddressPOSType,
    index,
    pageSize
  ): Promise<{ count: number; list: IPOSCreate[]; offset: number }> {
    const uc = new AddressPOSUseCase()

    return await uc.fetchInternal(
      {
        ...filter
      },
      index,
      pageSize
    )
  }

  return <AddressPOSContext.Provider value={{ ...context }}>
    {children}
  </AddressPOSContext.Provider>
})
export { AddressPOSProvider }

