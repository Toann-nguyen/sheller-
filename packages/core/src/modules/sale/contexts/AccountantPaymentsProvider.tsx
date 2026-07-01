
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusFilterOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CONFIRMATION_STATUS, IBill } from '../../../based/servers';
import { PaymentsUseCase } from '../usecase/payments-usecase';


export class AccountantPaymentFilterType extends IContextFilter {
  @observable customer_ids?: number;
  @observable lead_ids?: number;
  @observable confirmation_status?: CONFIRMATION_STATUS = undefined;
  @observable sort: string = '-' + StatusFilterOrderProcess.created_at;
  constructor() {
    super();
    makeObservable(this);
  }
};

export class AccountantPaymentsContextType extends IBaseContextType<IBill, AccountantPaymentFilterType> {

};

export const AccountantPaymentsContext = React.createContext<AccountantPaymentsContextType | null>(null);

interface IProviderProps {
  children: React.ReactChild,
  status: CONFIRMATION_STATUS
}

const AccountantPaymentsProvider = observer(({ children, status }: IProviderProps) => {
  const context = useBaseContextProvider<AccountantPaymentFilterType, IBill>(new AccountantPaymentFilterType(), request);

  React.useMemo(() => {
    context.onRefresh();
  }, [])

  async function request(filter: AccountantPaymentFilterType, index: number, pageSize: number): Promise<{ count: number, list: IBill[], offset: number }> {
    if (status !== CONFIRMATION_STATUS.ALL) {
      context.filter.confirmation_status = status;
    }
    const uc = new PaymentsUseCase();
    return await uc.fetchInternal({
      ...filter,
      // status: 2,
    }, index, pageSize);
  }

  return <AccountantPaymentsContext.Provider value={{
    ...context,
  }}>
    {children}
  </AccountantPaymentsContext.Provider >
})
export { AccountantPaymentsProvider };

