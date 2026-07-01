
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortrOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IOrder, OrderType } from '../../../based/servers';
import { OrdersUseWareHouseCase } from '../../sale/usecase/order-warehouse-usecase';
export class CustomerOrderFilterType extends IContextFilter {
  @observable include?: string = "sales_order_items"
  @observable customer_id?: number;
  @observable status?: string = undefined;
  @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
  @observable type?: OrderType
  constructor() {
    super();
    makeObservable(this);
  }
};

export class CustomerOrdersContextType extends IBaseContextType<IOrder, CustomerOrderFilterType> {

};

export const CustomerOrdersContext = React.createContext<CustomerOrdersContextType | null>(null);

interface IProviderProps {
  children: React.ReactChild,
  customer_id?: number;
  type?: OrderType;
}

const CustomerOrdersProvider = observer(({ children, customer_id, type }: IProviderProps) => {
  const context = useBaseContextProvider<CustomerOrderFilterType, IOrder>(new CustomerOrderFilterType(), request);

  React.useMemo(() => {
    if (customer_id)
      context.filter!.customer_id = customer_id;
    context.onRefresh();
  }, [])

  async function request(filter: CustomerOrderFilterType, index: number, pageSize: number): Promise<{ count: number, list: IOrder[], offset: number }> {
    if (customer_id)
      filter.customer_id = customer_id;
    if (type != OrderType.ALL) {
      filter.type = type;
    }
    const uc = new OrdersUseWareHouseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <CustomerOrdersContext.Provider value={{
    ...context,
  }}>
    {children}
  </CustomerOrdersContext.Provider >
})
export { CustomerOrdersProvider };

