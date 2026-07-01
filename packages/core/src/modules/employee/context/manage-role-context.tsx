import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusSortShipping } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { ManageRoleUseCase } from '../usecase'

export class ManageRoleContextType extends IBaseContextType<any, FilterManageRoleType> {
  dataUpdate?: any
  setDataUpdate?: (item: any) => void
  onUpdate?: (item: any, id: number) => Promise<any>
  onDeleteOnlyItem!: (id: string | number) => Promise<any>
}

export class FilterManageRoleType {
  @observable status?: 'active' | 'stop_active'
  @observable sort?: string = '-' + StatusSortShipping.created_at // "+"/"-" +  StatusSortContact
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const ManageRoleContext = React.createContext<ManageRoleContextType | null>(null)
const ManageRoleProvider = observer(({ children }: IProviderProps) => {
  const [dataUpdate, setDataUpdate] = React.useState<any>()
  const context = useBaseContextProvider<FilterManageRoleType, any>(new FilterManageRoleType(), request)
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterManageRoleType,
    index,
    pageSize
  ): Promise<{ count: number; list: any[]; offset: number }> {
    const uc = new ManageRoleUseCase()

    return await uc.fetchInternal(
      {
        ...filter
      },
      index,
      pageSize
    )
  }

  // async function deleteRequest(dataSelect: any[]): Promise<{ count: number; list: any[]; offset: number }> {
  //   const uc = new ManageRoleUseCase()
  //   let id_delete: (number | string | undefined)[] = []
  //   dataSelect.forEach((x) => {
  //     id_delete = [...id_delete, x.id]
  //   })
  //   return await uc.deleteInternal()
  // }

  const onDeleteOnlyItem = async (id: string | number) => {
    const uc = new ManageRoleUseCase()
    return await uc.deleteInternal(id)
  }
  const onUpdate = async (item: any, id: number) => {
    const uc = new ManageRoleUseCase()
    return await uc.updateInternal(item, id)
  }

  return (
    <ManageRoleContext.Provider value={{ ...context, dataUpdate, setDataUpdate, onUpdate, onDeleteOnlyItem }}>
      {children}
    </ManageRoleContext.Provider>
  )
})
export { ManageRoleProvider }
