
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortrOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IUser, OptionKPIModel } from '../../../models';
import { OptionKPIUseCase } from '../usecase/kpi-usecase';

export class ListOptionKPIFilterType extends IContextFilter {
  @observable status?: string = "0,1";
  @observable type?: string = "1,2";
  @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
  @observable users?: IUser[] = [];
  constructor() {
    super();
    makeObservable(this);
  }
};

export class ListOptionKPIsContextType extends IBaseContextType<OptionKPIModel, ListOptionKPIFilterType> {

};

export const ListOptionKPIsContext = React.createContext<ListOptionKPIsContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
}

const ListOptionKPIsProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<ListOptionKPIFilterType, OptionKPIModel>(new ListOptionKPIFilterType(), request);
  React.useEffect(() => {
    context.onRefresh()
  }, [])
  async function request(filter: ListOptionKPIFilterType, index: number, pageSize: number): Promise<{ count: number, list: OptionKPIModel[], offset: number }> {
    const uc = new OptionKPIUseCase();
    
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <ListOptionKPIsContext.Provider value={{
    ...context,
  }}>
    {children}
  </ListOptionKPIsContext.Provider >
})
export { ListOptionKPIsProvider };

