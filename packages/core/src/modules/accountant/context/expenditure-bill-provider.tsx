
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { PaymentsAPI } from '../../../based/servers';
import { EXPENSE_BILL_PAY_PURPOSE, ExpenditureScreenType, ExpenditureType, ResponseUseCase, SpendingPlanModel } from '../../../models';
import { ExpenditureUseCase } from '../usecase';
import { useManagementExpenditureBillsContext } from './management-expenditure-bills-context';

export class ExpenseBillFilterType extends IContextFilter {
  @observable sort: string = '-' + StatusSortBill.created_at;
  @observable status: ExpenditureType[] = [ExpenditureType.EXPENSE_SHEET_WATTING_HANDLE, ExpenditureType.EXPENSE_SHEET_COMPLETE];
  @observable expense_type?: EXPENSE_BILL_PAY_PURPOSE[] = [EXPENSE_BILL_PAY_PURPOSE.ORDER, EXPENSE_BILL_PAY_PURPOSE.CONTACT, EXPENSE_BILL_PAY_PURPOSE.OTHER]
  constructor() {
    super();
    makeObservable(this);
  }
};

export class ExpenseBillContextType extends IBaseContextType<SpendingPlanModel, ExpenseBillFilterType> {
  getMoneyAccount!: (account_id) => Promise<ResponseUseCase<any>>;
};

export const ExpenseBillContext = React.createContext<ExpenseBillContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
  type: ExpenditureScreenType
}

export const useExpenditureBillContext = () => {
  return React.useContext(ExpenseBillContext) as ExpenseBillContextType;
}

const ExpenseBillProvider = observer(({ children, type }: IProviderProps) => {
  const context = useBaseContextProvider<ExpenseBillFilterType, SpendingPlanModel>(new ExpenseBillFilterType(), request);
  const contextManager = useManagementExpenditureBillsContext();

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  React.useEffect(() => {
    if (contextManager.isRefreshing) {
      context.onRefresh()
    }
  }, [contextManager.isRefreshing])

  // React.useEffect(() => {
  //   context.onRefresh()
  // }, [contextManager.filter?.start, contextManager.filter?.end])

  const getMoneyAccount = async (account_id) => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }
    try {
      if (!account_id) {
        return res
      }
      let resApi = await PaymentsAPI.detailAccount(account_id)
      if (resApi.Status) {
        res.data = resApi.Data.data
        res.status = true
      }
    } catch (error: any) {
      console.warn(error)
      res.message = error.message
    }
    return res
  }


  async function request(filter: ExpenseBillFilterType, index: number, pageSize: number): Promise<{ count: number, list: SpendingPlanModel[], offset: number }> {

    // filter[StatusSortBill.payment_duedate] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

    const uc = new ExpenditureUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <ExpenseBillContext.Provider value={{
    ...context,
    getMoneyAccount,
  }}>
    {children}
  </ExpenseBillContext.Provider >
})
export { ExpenseBillProvider };

