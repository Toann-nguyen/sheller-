
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE, TRANSFER_WITHDRAWAL_MONEY_TYPE, TransferWithdrawalMoneyModel } from '../../../models/transfer-withdrawal-money-model';
import { TransferMoneyUseCase } from '../usecase/transfer-money-usecase';
import { useManagementTransferWithdrawMoneyContext } from './management-transfer-withdraw-money-provider';

export class TransferWithdrawalMoneyFilterType extends IContextFilter {
    @observable type: TRANSFER_WITHDRAWAL_MONEY_TYPE[] = [
        TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL,
        TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT,
        TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER,
    ]
    @observable receiver_type: TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE[] = [

    ];
    @observable sort?: string = '-' + "created_at";
    // @observable province?: IProvince[] = [];
    // @observable province_gso_id?: string = undefined
    constructor() {
        super();
        makeObservable(this);
    }
};


export class TransferWithdrawalMoneyContextType extends IBaseContextType<TransferWithdrawalMoneyModel, TransferWithdrawalMoneyFilterType> {
    onDeleteCompany?: ((id: number) => Promise<any>) | undefined;
};

export const TransferWithdrawalMoneyContext = React.createContext<TransferWithdrawalMoneyContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,

}

const TransferWithdrawalMoneyProvider = observer(({ children }: IProviderProps) => {
    const { isRefreshing } = useManagementTransferWithdrawMoneyContext();
    const context = useBaseContextProvider<TransferWithdrawalMoneyFilterType, TransferWithdrawalMoneyModel>(
        new TransferWithdrawalMoneyFilterType(),
        request,
    );


    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: TransferWithdrawalMoneyFilterType,
        index: number,
        pageSize: number
    ): Promise<{ count: number, list: TransferWithdrawalMoneyModel[], offset: number }> {
        const uc = new TransferMoneyUseCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    return <TransferWithdrawalMoneyContext.Provider value={{
        ...context
    }}>
        {children}
    </TransferWithdrawalMoneyContext.Provider >
})
export { TransferWithdrawalMoneyProvider };

