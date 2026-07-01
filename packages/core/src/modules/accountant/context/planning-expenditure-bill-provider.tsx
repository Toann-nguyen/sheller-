
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { BENEFICIARY_TYPE, BillPaydateType, ExpenditureScreenType, ExpenditureType, SPENDING_PLANNING_PERIODIC, SpendingPlanModel } from '../../../models';
import { SpendingPlanUseCase } from '../usecase/spending-plan-usecase';
import { useManagementExpenditureBillsContext } from './management-expenditure-bills-context';

export class SpendingPlanFilterType extends IContextFilter {
  @observable status?: ExpenditureType[] = [ExpenditureType.UNPAY, ExpenditureType.DONE, ExpenditureType.CANCEL, ExpenditureType.OVERDUE];
  @observable sort: string = '-' + StatusSortBill.created_at;
  @observable deadline?: BillPaydateType[] = [];
  @observable screen?: ExpenditureScreenType = undefined;
  @observable receiver_id?: number = undefined;
  @observable is_deposit?: number = undefined;
  @observable receiver_type?: BENEFICIARY_TYPE = undefined;
  @observable is_allocation?: SPENDING_PLANNING_PERIODIC[] = [SPENDING_PLANNING_PERIODIC.NOT_PERIODIC, SPENDING_PLANNING_PERIODIC.PERIODIC]
  constructor() {
    super();
    makeObservable(this);
  }
};

export class SpendingPlanContextType extends IBaseContextType<SpendingPlanModel, SpendingPlanFilterType> {

};

export const SpendingPlanContext = React.createContext<SpendingPlanContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
  is_deposit?: number
  type: ExpenditureScreenType
}

const SpendingPlanProvider = observer(({ children, type, is_deposit }: IProviderProps) => {
  const context = useBaseContextProvider<SpendingPlanFilterType, SpendingPlanModel>(new SpendingPlanFilterType(), request);
  const contextManager = useManagementExpenditureBillsContext();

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

  async function request(filter: SpendingPlanFilterType, index: number, pageSize: number): Promise<{ count: number, list: SpendingPlanModel[], offset: number }> {
    // if (contextManager.tabActive !== ExpenditureScreenType.DEADLINE_OVERDUE) {
    //   filter[contextManager.filter!.typeFilter] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

    // }
    if (contextManager.tabActive === ExpenditureScreenType.DEADLINE_OVERDUE) {
      // filter[contextManager.filter!.typeFilter] = `${moment().add(-15, "day").format("YYYY-MM-DD")},${moment().add(15, "day").format("YYYY-MM-DD")}`;
    }

    if (type == ExpenditureScreenType.ALL) {
      filter.screen = undefined
    } else {
      filter.screen = type
    }

    if (type != ExpenditureScreenType.ALL && type != ExpenditureScreenType.DEADLINE_OVERDUE) {
      filter.status = undefined
      filter.is_allocation = undefined
    }

    if (Boolean(is_deposit)) {
      filter.is_deposit = is_deposit
    }

    const uc = new SpendingPlanUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <SpendingPlanContext.Provider value={{
    ...context,
  }}>
    {children}
  </SpendingPlanContext.Provider >
})
export { SpendingPlanProvider };

