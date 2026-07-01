
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { ISFILTER_DEFAULT_PAYMENT_ORDER, IUser, PAYMENT_ORDER_APPROVE_STATUS, PaymentOrderModel } from '../../../models';
import { PaymentOrderUseCase } from '../usecase';
import { useManagementPaymentOrdersContext } from './management-payment-orrder-screen-context';

export class PaymentOrderFilterType extends IContextFilter {
  @observable sort: string = '-' + StatusSortBill.created_at;
  @observable created_by_id?: string = undefined
  @observable users?: IUser[] = []
  @observable users_created?: IUser[] = [];
  @observable expense_plan_option: ISFILTER_DEFAULT_PAYMENT_ORDER[] = [];
  @observable status?: PAYMENT_ORDER_APPROVE_STATUS = undefined
  constructor() {
    super();
    makeObservable(this);
  }
};

export class PaymentOrderContextType extends IBaseContextType<PaymentOrderModel, PaymentOrderFilterType> {

};

export const PaymentOrderContext = React.createContext<PaymentOrderContextType | null>(null);

export function usePaymentOrderContext(): PaymentOrderContextType {
  return React.useContext(PaymentOrderContext) as PaymentOrderContextType
}


interface IProviderProps {
  children: React.ReactNode,
  type: PAYMENT_ORDER_APPROVE_STATUS
}

const PaymentOrderProvider = observer(({ children, type }: IProviderProps) => {
  const context = useBaseContextProvider<PaymentOrderFilterType, PaymentOrderModel>(new PaymentOrderFilterType(), request);
  const contextManager = useManagementPaymentOrdersContext();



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

  async function request(filter: PaymentOrderFilterType, index: number, pageSize: number): Promise<{ count: number, list: PaymentOrderModel[], offset: number }> {

    filter[StatusSortBill.payment_at] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

    if (type == PAYMENT_ORDER_APPROVE_STATUS.ALL) {
      filter.status = undefined
    } else {
      filter.status = type
    }

    const uc = new PaymentOrderUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <PaymentOrderContext.Provider value={{
    ...context,
  }}>
    {children}
  </PaymentOrderContext.Provider >
})
export { PaymentOrderProvider };

