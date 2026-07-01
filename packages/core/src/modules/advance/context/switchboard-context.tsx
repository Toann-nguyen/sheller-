import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusAdvance } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { ISwitchboardCreate } from '../../../based/servers'
import { SwitchboardUseCase } from '../usecase'

export class SwitchboardContextType extends IBaseContextType<ISwitchboardCreate, FilterSwitchboardType> {
}

export class FilterSwitchboardType {
  @observable sort?: string = '-' + StatusAdvance.created_at // "+"/"-" +  StatusSortContact
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const SwitchboardContext = React.createContext<SwitchboardContextType | null>(null)
const SwitchboardProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterSwitchboardType, ISwitchboardCreate>(new FilterSwitchboardType(), request)
  const [itemUpdate, setItemUpdate] = React.useState<ISwitchboardCreate>()
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterSwitchboardType,
    index,
    pageSize
  ): Promise<{ count: number; list: ISwitchboardCreate[]; offset: number }> {
    const uc = new SwitchboardUseCase()

    return await uc.fetchInternal(
      {
        ...filter
      },
      index,
      pageSize
    )
  }

  return <SwitchboardContext.Provider value={{ ...context }}>
    {children}
  </SwitchboardContext.Provider>
})
export { SwitchboardProvider }

