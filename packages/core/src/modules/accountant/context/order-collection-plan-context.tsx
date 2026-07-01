
import { observer } from 'mobx-react';
import * as React from 'react';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { IOrderRefbyIncomePlan } from '../../../based/servers';
import { OrdersUseCase } from '../../sale/usecase/orders-usecase';
import { useManagementAccountantBillsContext } from './management-accountant-bills-context';

class FilterOrderMissingColectionPlanType {

};

export class OrderWithColectionPlanType extends IBaseContextType<IOrderRefbyIncomePlan, FilterOrderMissingColectionPlanType> {

};

export const OrderWithColectionPlanContext = React.createContext<OrderWithColectionPlanType | null>(null);

interface IProviderProps {
  children: React.ReactChild,
}

export const useOrderWithColectionPlanContext = () => {
  return React.useContext(OrderWithColectionPlanContext) as OrderWithColectionPlanType;
}

const OrderWithColectionPlanProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterOrderMissingColectionPlanType, IOrderRefbyIncomePlan>(new FilterOrderMissingColectionPlanType(), request);
  const contextManager = useManagementAccountantBillsContext();

  React.useMemo(() => {
    context.onRefresh();
  }, [])

  React.useEffect(() => {
    if (contextManager.isRefreshing) {
      context.onRefresh()
    }
  }, [contextManager.isRefreshing])

  async function request(filter: FilterOrderMissingColectionPlanType, index: number, pageSize: number): Promise<{ count: number, list: IOrderRefbyIncomePlan[], offset: number }> {

    const uc = new OrdersUseCase();
    return await uc.fetchIncomePlannMissing(
      {
        ...filter,
      },
      index,
      pageSize = 5
    )
  }

  return <OrderWithColectionPlanContext.Provider value={{
    ...context,
  }}>
    {children}
  </OrderWithColectionPlanContext.Provider >
})
export { OrderWithColectionPlanProvider };

