
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortRefundDeposit } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { DepositCategories, DepositFilterStatus, DepositStatus, SpendingPlanModel } from '../../../models';
import { RefundDepositUseCase } from '../usecase/refund-deposit-bill-usecase';
import { useManagementRefundDepositContext } from './management-refund-deposit-state-context';

export class RefundDepositBillFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortRefundDeposit.maturity_at;
    @observable type: number[] = [DepositCategories.CONTRACT, DepositCategories.ORDER];
    @observable status?: DepositFilterStatus[] = undefined
    @observable screen: string = '';
    constructor() {
        super();
        makeObservable(this);
    }
};

export class RefundDepositBillContextType extends IBaseContextType<SpendingPlanModel, RefundDepositBillFilterType> {
};

export const RefundDepositBillContext = React.createContext<RefundDepositBillContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    type: DepositStatus
}

export const useRefundDepoBillContext = () => {
    return React.useContext(RefundDepositBillContext) as RefundDepositBillContextType;
}

const RefundDepositBillProvider = observer(({ children, type }: IProviderProps) => {
    const context = useBaseContextProvider<RefundDepositBillFilterType, SpendingPlanModel>(new RefundDepositBillFilterType(), request);
    const contextManager = useManagementRefundDepositContext();

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    React.useEffect(() => {
        if (contextManager.isRefreshing) {
            context.onRefresh()
        }
    }, [contextManager.isRefreshing])

    async function request(filter: RefundDepositBillFilterType, index: number, pageSize: number): Promise<{ count: number, list: SpendingPlanModel[], offset: number }> {

        if (Boolean(type)) {
            filter.screen = type
            filter.status = [DepositFilterStatus.ONTIME, DepositFilterStatus.OVERDUE]
        }
        // filter[StatusSortRefundDeposit.payment_duedate] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

        const uc = new RefundDepositUseCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    return <RefundDepositBillContext.Provider value={{
        ...context,
    }}>
        {children}
    </RefundDepositBillContext.Provider >
})
export { RefundDepositBillProvider };

