
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { useManagementProcessOrderContext } from '..';
import { StatusSortrOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IOrderV3, OBJECT_EXPORT_TYPE, SALE_APPROVAL_STATE, STATE_PROCESSING_ORDER_ASSIGN } from '../../../based/servers';
import { IPOS, IUser, ORDER_TYPE } from '../../../models';
import { OrdersUseWareHouseCase } from '../../sale/usecase/order-warehouse-usecase';

export class ProcessOrderV3FilterType extends IContextFilter {
    @observable include?: string = "sales_order_items"
    @observable lead_id?: number;
    @observable status?: string = undefined;
    @observable state?: STATE_PROCESSING_ORDER_ASSIGN = undefined
    @observable sale_approval_state = SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_APPROVED
    @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
    @observable type: ORDER_TYPE[] = [
        ORDER_TYPE.TYPE_POS,
        ORDER_TYPE.TYPE_TELESALES,
    ];
    @observable users_created?: IUser[] = [];
    @observable created_by_id?: string = undefined;
    @observable object_export_ids?: string = undefined
    @observable object_export_info?: IPOS[] = []
    @observable object_export_type?: OBJECT_EXPORT_TYPE = undefined;
    constructor() {
        super();
        makeObservable(this);
    }
};

export class ProcessOrdersV3ContextType extends IBaseContextType<IOrderV3, ProcessOrderV3FilterType> {

};

export const ProcessOrdersV3Context = React.createContext<ProcessOrdersV3ContextType | null>(null);

interface IProviderProps {
    children: React.ReactChild,
    state: STATE_PROCESSING_ORDER_ASSIGN;
}

const ProcessOrdersV3Provider = observer(({ children, state }: IProviderProps) => {
    const context = useBaseContextProvider<ProcessOrderV3FilterType, IOrderV3>(new ProcessOrderV3FilterType(), request);
    const { filter } = useManagementProcessOrderContext();
    // React.useMemo(() => {
    //     context.onRefresh();
    // }, [])

    React.useEffect(() => {
        context.onRefresh();
    }, [filter?.end, filter?.start, filter!.typeFilter])

    async function request(filterParam: ProcessOrderV3FilterType, index: number, pageSize: number): Promise<{ count: number, list: IOrderV3[], offset: number }> {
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
        return await uc.fetchInternalOrderV3({
            ...filterParam,
            is_skip_warehouse: true,
        }, index, pageSize);
    }

    return <ProcessOrdersV3Context.Provider value={{
        ...context,
    }}>
        {children}
    </ProcessOrdersV3Context.Provider >
})
export { ProcessOrdersV3Provider };

