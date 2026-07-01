
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IBill, RECIEPT_BILL_COLLECTION_PURPOSE } from '../../../based/servers';
import { AccountantScreentType } from '../../../models';
import { BillsUseCase } from '../usecase/bill-usecase';
import { useManagementAccountantBillsContext } from './management-accountant-bills-context';

export class RecieptBillFilterType extends IContextFilter {
  @observable sort: string = '+' + StatusSortBill.created_at;
  @observable income_type?: RECIEPT_BILL_COLLECTION_PURPOSE[] = [RECIEPT_BILL_COLLECTION_PURPOSE.ORDER, RECIEPT_BILL_COLLECTION_PURPOSE.CONTACT, RECIEPT_BILL_COLLECTION_PURPOSE.OTHER]
  constructor() {
    super();
    makeObservable(this);
  }
};

export class RecieptBillContextType extends IBaseContextType<IBill, RecieptBillFilterType> {

};

export const RecieptBillContext = React.createContext<RecieptBillContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
  type: AccountantScreentType
}

const RecieptBillProvider = observer(({ children, type }: IProviderProps) => {
  const context = useBaseContextProvider<RecieptBillFilterType, IBill>(new RecieptBillFilterType(), request);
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

  async function request(filter: RecieptBillFilterType, index: number, pageSize: number): Promise<{ count: number, list: IBill[], offset: number }> {

    filter[StatusSortBill.payment_at] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

    const uc = new BillsUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <RecieptBillContext.Provider value={{
    ...context,
  }}>
    {children}
  </RecieptBillContext.Provider >
})
export { RecieptBillProvider };

