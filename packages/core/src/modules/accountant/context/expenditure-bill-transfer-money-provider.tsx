
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { EXPENSE_BILL_STATUS, SpendingPlanModel } from '../../../models';
import { ExpenditureUseCase } from '../usecase';
import { useManagementTransferWithdrawMoneyContext } from './management-transfer-withdraw-money-provider';

export class ExpenditureBillTransferMoneyFilterType extends IContextFilter {
    @observable status: EXPENSE_BILL_STATUS[] = [EXPENSE_BILL_STATUS.WAIT_TRANSFER_MONEY];
    // @observable status?: ExpenditureType[] = [ExpenditureType.UNPAY, ExpenditureType.DONE, ExpenditureType.CANCEL, ExpenditureType.OVERDUE];
    @observable sort: string = '-' + StatusSortBill.created_at;
    constructor() {
        super();
        makeObservable(this);
    }
};

export class ExpenditureBillTransferMoneyContextType extends IBaseContextType<SpendingPlanModel, ExpenditureBillTransferMoneyFilterType> {

};

export const ExpenditureBillTransferMoneyContext = React.createContext<ExpenditureBillTransferMoneyContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
}

const ExpenditureBillTransferMoneyProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<ExpenditureBillTransferMoneyFilterType, SpendingPlanModel>(new ExpenditureBillTransferMoneyFilterType(), request);
    const contextManager = useManagementTransferWithdrawMoneyContext();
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

    async function request(filter: ExpenditureBillTransferMoneyFilterType, index: number, pageSize: number): Promise<{ count: number, list: SpendingPlanModel[], offset: number }> {

        const uc = new ExpenditureUseCase();
        return await uc.fetchInternal({
            ...filter
        }, index, pageSize);
    }
    return <ExpenditureBillTransferMoneyContext.Provider value={{
        ...context,
    }}>
        {children}
    </ExpenditureBillTransferMoneyContext.Provider >
})
export { ExpenditureBillTransferMoneyProvider };

