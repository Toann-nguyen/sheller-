
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { AccountantScreentType, BillPaydateType, BillType, ContactModel, IUser, InCommingPlanModel } from '../../../models';
import { IncomePlanUseCase } from '../usecase/income-plan-usecase';
import { useManagementAccountantBillsContext } from './management-accountant-bills-context';

export class IncommingPlanFilterType extends IContextFilter {
  @observable status?: BillType[] = [BillType.NOT_YET_DONE, BillType.OVERDUE, BillType.RECONCILIATION, BillType.RECONFIRM, BillType.FAIL];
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

export class IncommingPlanContextType extends IBaseContextType<InCommingPlanModel, IncommingPlanFilterType> {

};

export const IncommingPlanContext = React.createContext<IncommingPlanContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
  is_deposit?: number
  type: AccountantScreentType
}

const IncommingPlanProvider = observer(({ children, type, is_deposit }: IProviderProps) => {
  const context = useBaseContextProvider<IncommingPlanFilterType, InCommingPlanModel>(new IncommingPlanFilterType(), request);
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

  async function request(filter: IncommingPlanFilterType, index: number, pageSize: number): Promise<{ count: number, list: InCommingPlanModel[], offset: number }> {
    if (contextManager.tabActive !== AccountantScreentType.DEADLINE_OVERDUE) {
      filter[contextManager.filter!.typeFilter] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

    }
    if (contextManager.tabActive === AccountantScreentType.DEADLINE_OVERDUE) {
      filter[contextManager.filter!.typeFilter] = `${moment().add(-15, "day").format("YYYY-MM-DD")},${moment().add(15, "day").format("YYYY-MM-DD")}`;
    }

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

  return <IncommingPlanContext.Provider value={{
    ...context,
  }}>
    {children}
  </IncommingPlanContext.Provider >
})
export { IncommingPlanProvider };

