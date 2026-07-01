
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { AccountantScreentType, BillPaydateType, BillType, ContactModel, IUser, InCommingPlanModel } from '../../../models';
import { IncomePlanUseCase } from '../usecase/income-plan-usecase';
import { useManagementRefundDepositContext } from './management-refund-deposit-state-context';

export class DepositFilterType extends IContextFilter {
  @observable status?: BillType[] = [BillType.NOT_YET_DONE, BillType.OVERDUE];
  @observable sort: string = '+' + StatusSortBill.expected_date;
  @observable deadline?: BillPaydateType[] = [];
  @observable user_ids?: string = undefined;
  @observable users?: IUser[] = [];
  @observable contacts?: ContactModel[] = [];
  @observable contact_ids?: string = undefined;
  @observable screen?: AccountantScreentType = undefined
  @observable is_deposit?: number = undefined

  constructor() {
    super();
    makeObservable(this);
  }
};

export class DepositContextType extends IBaseContextType<InCommingPlanModel, DepositFilterType> {

};

export const DepositContext = React.createContext<DepositContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
  is_deposit?: number
  type: AccountantScreentType
}

const DepositProvider = observer(({ children, type, is_deposit }: IProviderProps) => {
  const context = useBaseContextProvider<DepositFilterType, InCommingPlanModel>(new DepositFilterType(), request);
  const contextManager = useManagementRefundDepositContext();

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

  async function request(filter: DepositFilterType, index: number, pageSize: number): Promise<{ count: number, list: InCommingPlanModel[], offset: number }> {
    filter[StatusSortBill.expected_date] = `${moment().add(-15, "day").format("YYYY-MM-DD")},${moment().add(15, "day").format("YYYY-MM-DD")}`;

    if (type == AccountantScreentType.ALL) {
      filter.screen = undefined
    } else {
      filter.screen = type
    }

    if (type != AccountantScreentType.ALL && type != AccountantScreentType.DEADLINE_OVERDUE) {
      filter.status = undefined
    }

    if (Boolean(is_deposit)) {
      filter.is_deposit = is_deposit
    }

    const uc = new IncomePlanUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <DepositContext.Provider value={{
    ...context,
  }}>
    {children}
  </DepositContext.Provider >
})
export { DepositProvider };

