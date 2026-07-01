import { makeAutoObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import React from 'react'
import { StatusAdvance } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { IStaffModel } from '../../../models'
import { StaffUseCase } from '../usecase/'

export class StaffContextType extends IBaseContextType<IStaffModel, FilterStaffType> {
  updateStatus!: (item: IStaffModel) => void;
}

export class FilterStaffType {
  @observable status: number[] = [0, 1]
  @observable is_active?: 0 | 1 = undefined;
  @observable sort?: string = '-' + StatusAdvance.created_at // "+"/"-" +  StatusSortContact}
  constructor() {
    makeAutoObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactNode
}

export const StaffContext = React.createContext<StaffContextType | null>(null)
const StaffProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterStaffType, IStaffModel>(new FilterStaffType(), request)

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterStaffType,
    index,
    page_size
  ): Promise<{ count: number; offset: number; list: IStaffModel[] }> {
    let filterTemp: any = filter;
    // filterTemp.active = filter.status.join(',')
    const uc = new StaffUseCase()
    return await uc.fetchListUser({ ...filterTemp, include: "roles" }, index, page_size)
  }

  const updateStatus = async (item: IStaffModel) => {
    const uc = new StaffUseCase()
    await uc.updatelUser(item);
  }

  return <StaffContext.Provider
    value={{ ...context, updateStatus }}>
    {children}
  </StaffContext.Provider>
})

export { StaffProvider }

