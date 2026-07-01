
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortrOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IBill } from '../../../based/servers';
import { AllocateKPIModel } from '../../../models';
import { KPIUseCase } from '../usecase/kpi-usecase';

export class AllocateKPIForSaleFilterType extends IContextFilter {
  @observable status?: string = "1,2";
  @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
  constructor() {
    super();
    makeObservable(this);
  }
};

export class AllocateKPIForSalesContextType extends IBaseContextType<AllocateKPIModel, AllocateKPIForSaleFilterType> {

};

export const AllocateKPIForSalesContext = React.createContext<AllocateKPIForSalesContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
}

const AllocateKPIForSalesProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<AllocateKPIForSaleFilterType, AllocateKPIModel>(new AllocateKPIForSaleFilterType(), request);
  React.useEffect(() => {
    context.onRefresh()
  }, [])
  async function request(filter: AllocateKPIForSaleFilterType, index: number, pageSize: number): Promise<{ count: number, list: IBill[], offset: number }> {
    const uc = new KPIUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <AllocateKPIForSalesContext.Provider value={{
    ...context,
  }}>
    {children}
  </AllocateKPIForSalesContext.Provider >
})
export { AllocateKPIForSalesProvider };

