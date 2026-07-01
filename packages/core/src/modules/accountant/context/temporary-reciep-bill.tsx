
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { BillType, InCommingPlanModel } from '../../../models';
import { BillsUseCase } from '../usecase/bill-usecase';
import { useManagementAccountantBillsContext } from './management-accountant-bills-context';

class FilterTempReceiptType {
  @observable sort: string = '-' + StatusSortBill.expected_date;
  @observable status?: BillType[] = [BillType.RECONFIRM, BillType.RECONCILIATION]
  constructor() {
    makeObservable(this);
  }
};

export class TemporaryRecieptBillType extends IBaseContextType<InCommingPlanModel, FilterTempReceiptType> {
  freshingList!: () => void;
  loadingList?: boolean;
};

export const TemporaryRecieptBillContext = React.createContext<TemporaryRecieptBillType | null>(null);

interface IProviderProps {
  children: React.ReactChild,
}

export const useTemporaryRecieptBillContext = () => {
  return React.useContext(TemporaryRecieptBillContext) as TemporaryRecieptBillType;
}

const TemporaryRecieptBillProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterTempReceiptType, InCommingPlanModel>(new FilterTempReceiptType(), request);
  const contextManager = useManagementAccountantBillsContext();
  const [loadingList, setLoadingList] = React.useState<boolean>(false)

  React.useMemo(() => {
    context.onRefresh();
  }, [])

  React.useEffect(() => {
    if (contextManager.isRefreshing) {
      context.onRefresh()
    }
  }, [contextManager.isRefreshing])

  React.useEffect(() => {
    context.onRefresh()
  }, [contextManager.filter?.start, contextManager.filter?.end])

  const freshingList = () => {
    setLoadingList(true)
    setTimeout(() => {
      setLoadingList(false)
    }, 1000);
  }


  async function request(filter: FilterTempReceiptType, index: number, pageSize: number): Promise<{ count: number, list: InCommingPlanModel[], offset: number }> {
    filter[StatusSortBill.payment_duedate] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`
    const uc = new BillsUseCase();
    return await uc.fetchTempRecieptBill({
      ...filter,
    }, index, pageSize = 2);
  }

  return <TemporaryRecieptBillContext.Provider value={{
    freshingList,
    loadingList,
    ...context,
  }}>
    {children}
  </TemporaryRecieptBillContext.Provider >
})
export { TemporaryRecieptBillProvider };

