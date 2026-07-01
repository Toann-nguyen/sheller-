
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortrOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IOrder, STATE_PROCESSING_ORDER_ASSIGN } from '../../../based/servers';
import { ORDER_TYPE } from '../../../models';
import { useManagementProcessOrderContext } from '../../order';
import { OrdersUseWareHouseCase } from '../usecase/order-warehouse-usecase';

export class ProcessOrderFilterType extends IContextFilter {
  @observable include?: string = "sales_order_items"
  @observable lead_id?: number;
  @observable status?: string = undefined;
  @observable state?: STATE_PROCESSING_ORDER_ASSIGN = undefined
  @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
  @observable type: ORDER_TYPE[] = [
    ORDER_TYPE.TYPE_POS,
    ORDER_TYPE.TYPE_TELESALES,
  ];
  constructor() {
    super();
    makeObservable(this);
  }
};

export class ProcessOrdersContextType extends IBaseContextType<IOrder, ProcessOrderFilterType> {

};

export const ProcessOrdersContext = React.createContext<ProcessOrdersContextType | null>(null);

interface IProviderProps {
  children: React.ReactChild,
  lead_id?: number;
  state: STATE_PROCESSING_ORDER_ASSIGN;
}

const ProcessOrdersProvider = observer(({ children, lead_id, state }: IProviderProps) => {
  const context = useBaseContextProvider<ProcessOrderFilterType, IOrder>(new ProcessOrderFilterType(), request);
  const { filter } = useManagementProcessOrderContext();
  React.useMemo(() => {
    if (lead_id)
      context.filter!.lead_id = lead_id;
    context.onRefresh();
  }, [])

  React.useEffect(() => {
    context.onRefresh();
  }, [filter?.end, filter?.start, filter!.typeFilter])

  async function request(filterParam: ProcessOrderFilterType, index: number, pageSize: number): Promise<{ count: number, list: IOrder[], offset: number }> {
    if (lead_id)
      filterParam.lead_id = lead_id;
    if (state != STATE_PROCESSING_ORDER_ASSIGN.ALL) {
      filterParam.state = state;
    }
    if (filterParam?.type && filterParam.type?.length > 0) {
      filterParam = {
        ...filterParam,
        type: filterParam.type.join(",") as any
      }
    }

    if (filter?.typeFilter) {
      filterParam[filter?.typeFilter!] = `${filter!.start}${','}${filter!.end}`
    }

    const uc = new OrdersUseWareHouseCase();
    return await uc.fetchInternalJoinWarehouse({
      ...filterParam,
      is_skip_warehouse: true,
    }, index, pageSize);
  }

  return <ProcessOrdersContext.Provider value={{
    ...context,
  }}>
    {children}
  </ProcessOrdersContext.Provider >
})
export { ProcessOrdersProvider };

