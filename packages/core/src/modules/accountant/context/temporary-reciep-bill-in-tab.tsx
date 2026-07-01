
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { BillPaydateType, BillType, InCommingPlanModel } from '../../../models';
import { BillsUseCase } from '../usecase/bill-usecase';
import { useManagementAccountantBillsContext } from './management-accountant-bills-context';

export class FilterTempReceiptInTabType {
  @observable sort: string = '+' + StatusSortBill.created_at;
  @observable status?: BillType = undefined
  @observable collection_deadline?: BillPaydateType[] = [];
  constructor() {
    makeObservable(this);
  }
};

export class TemporaryRecieptBillInTabType extends IBaseContextType<InCommingPlanModel, FilterTempReceiptInTabType> {

};

export const TemporaryRecieptBillInTabVContext = React.createContext<TemporaryRecieptBillInTabType | null>(null);

interface IProviderProps {
  children: React.ReactChild,
  type: BillType
}

export const useTemporaryRecieptBillInTabContext = () => {
  return React.useContext(TemporaryRecieptBillInTabVContext) as TemporaryRecieptBillInTabType;
}

const TemporaryRecieptBillInTabProvider = observer(({ children, type }: IProviderProps) => {
  const context = useBaseContextProvider<FilterTempReceiptInTabType, InCommingPlanModel>(new FilterTempReceiptInTabType(), request);
  const contextManager = useManagementAccountantBillsContext();


  React.useEffect(() => {
    context.onRefresh()
  }, [])

  React.useEffect(() => {
    if (contextManager.isRefreshing) {
      context.onRefresh()
    }
  }, [contextManager.isRefreshing])

  React.useEffect(() => {
    context.onRefresh()
  }, [contextManager.filter?.start, contextManager.filter?.end])


  async function request(filter: FilterTempReceiptInTabType, index: number, pageSize: number): Promise<{ count: number, list: InCommingPlanModel[], offset: number }> {
    filter[StatusSortBill.sales_receipt_at] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`
    filter.status = type
    const uc = new BillsUseCase();
    return await uc.fetchTempRecieptBill({
      ...filter,
    },
      index,
      pageSize);
  }

  return <TemporaryRecieptBillInTabVContext.Provider value={{
    ...context,
  }}>
    {children}
  </TemporaryRecieptBillInTabVContext.Provider >
})
export { TemporaryRecieptBillInTabProvider };

