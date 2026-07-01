
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { SpendingPlanModel } from '../../../models';
import { ExpenditureUseCase } from '../usecase';
import { useManagementExpenditureBillsContext } from './management-expenditure-bills-context';

class FilterTempExpenseType {
  @observable sort: string = '-' + StatusSortBill.created_at;
  constructor() {
    makeObservable(this);
  }
};

export class TemporaryExpenseBillType extends IBaseContextType<SpendingPlanModel, FilterTempExpenseType> {
  freshingList!: () => void;
  loadingList?: boolean;
};

export const TemporaryExpenseBillContext = React.createContext<TemporaryExpenseBillType | null>(null);

interface IProviderProps {
  children: React.ReactChild,
}

export const useTemporaryExpenseBillContext = () => {
  return React.useContext(TemporaryExpenseBillContext) as TemporaryExpenseBillType;
}

const TemporaryExpenseBillProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterTempExpenseType, SpendingPlanModel>(new FilterTempExpenseType(), request);
  const contextManager = useManagementExpenditureBillsContext();
  const [loadingList, setLoadingList] = React.useState<boolean>(false)

  React.useMemo(() => {
    context.onRefresh();
  }, [])

  React.useEffect(() => {
    if (contextManager.isRefreshing) {
      context.onRefresh()
    }
  }, [contextManager.isRefreshing])

  const freshingList = () => {
    setLoadingList(true)
    setTimeout(() => {
      setLoadingList(false)
    }, 1000);
  }


  async function request(filter: FilterTempExpenseType, index: number, pageSize: number): Promise<{ count: number, list: SpendingPlanModel[], offset: number }> {

    const uc = new ExpenditureUseCase();
    return await uc.fetchTempExpenseBill({
      ...filter,
    }, index, pageSize = 5);
  }

  return <TemporaryExpenseBillContext.Provider value={{
    freshingList,
    loadingList,
    ...context,
  }}>
    {children}
  </TemporaryExpenseBillContext.Provider >
})
export { TemporaryExpenseBillProvider };

