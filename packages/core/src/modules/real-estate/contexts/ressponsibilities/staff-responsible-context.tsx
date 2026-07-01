import { makeAutoObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import React from 'react';
import { StatusAdvance } from '../../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../../based/context';
import { IStaffModel } from '../../../../models';
import { StaffUseCase } from '../../../employee/usecase';

class StaffContextType extends IBaseContextType<IStaffModel, FilterStaffType> {
}

 class FilterStaffType {
  @observable status: number[] = [0, 1]
  @observable is_active?: 0 | 1 = 1;
  @observable sort?: string = '-' + StatusAdvance.created_at // "+"/"-" +  StatusSortContact}
  constructor() {
    makeAutoObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactNode
  onGetTotal?: (total: number) => void
}

export const StaffResponsibleContext = React.createContext<StaffContextType | null>(null)
const StaffResponsibleProvider = observer(({ children, onGetTotal }: IProviderProps) => {
  const context = useBaseContextProvider<FilterStaffType, IStaffModel>(new FilterStaffType(), request)

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  React.useEffect(() => {
    if (context) {
      onGetTotal && onGetTotal(context.total)
    }
  }, [context, onGetTotal])

  async function request(
    filter: FilterStaffType,
    index,
    page_size
  ): Promise<{ count: number; offset: number; list: IStaffModel[] }> {
    let filterTemp: any = filter;
    
    const uc = new StaffUseCase()
    return await uc.fetchListUser({ ...filterTemp, include: "roles" }, index, page_size)
  }

  return <StaffResponsibleContext.Provider
    value={{ ...context }}>
    {children}
  </StaffResponsibleContext.Provider>
})

export { StaffResponsibleProvider };

