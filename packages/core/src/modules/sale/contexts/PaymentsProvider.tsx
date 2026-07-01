
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortrOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IBill } from '../../../based/servers';
import { PaymentsUseCase } from '../usecase/payments-usecase';

export class PaymentFilterType extends IContextFilter {
  @observable customer_ids?: number;
  @observable lead_ids?: number;
  @observable status?: string = undefined;
  @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
  constructor() {
    super();
    makeObservable(this);
  }
};

export class PaymentsContextType extends IBaseContextType<IBill, PaymentFilterType> {

};

export const PaymentsContext = React.createContext<PaymentsContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
  lead_id?: number;
  customer_id?: number;
}

const PaymentsProvider = observer(({ children, lead_id, customer_id }: IProviderProps) => {
  const context = useBaseContextProvider<PaymentFilterType, IBill>(new PaymentFilterType(), request);

  React.useMemo(() => {
    if (lead_id)
      context.filter.lead_ids = lead_id;
    if (customer_id) {
      context.filter.customer_ids = customer_id;
    }
    context.onRefresh();
  }, [])

  async function request(filter: PaymentFilterType, index: number, pageSize: number): Promise<{ count: number, list: IBill[], offset: number }> {
    if (lead_id)
      filter.lead_ids = lead_id;
    if (customer_id) {
      filter.customer_ids = customer_id;
    }
    const uc = new PaymentsUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <PaymentsContext.Provider value={{
    ...context,
  }}>
    {children}
  </PaymentsContext.Provider >
})
export { PaymentsProvider };

