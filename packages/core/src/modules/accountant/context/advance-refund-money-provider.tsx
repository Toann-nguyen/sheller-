import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { ADVANCE_REFUND_MONEY_RETURN_STATUS, ADVANCE_REFUND_MONEY_STATUS, ADVANCE_REFUND_MONEY_TYPE, AdvanceRefundMoneyModel } from '../../../models';
import { AdvanceMoneyUseCase } from '../usecase';
import { useManagementAdvanceMoneyContext } from './management-advance-refund-money-provider';
class StatusFilterType {
    @observable type!: StatusSortWarehouse
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeObservable(this)
    }
}

export class AdvanceRefundMoneyContextType extends IBaseContextType<AdvanceRefundMoneyModel, FilterAdvanceRefundMoneyType> {
}

const renderStatusReturn = (status: ADVANCE_REFUND_MONEY_STATUS) => {
    if (status === ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE) {
        return [ADVANCE_REFUND_MONEY_RETURN_STATUS.OVERDUE, ADVANCE_REFUND_MONEY_RETURN_STATUS.NEW];
    } else if (status === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT) {
        return [ADVANCE_REFUND_MONEY_RETURN_STATUS.NEW, ADVANCE_REFUND_MONEY_RETURN_STATUS.OVERDUE, ADVANCE_REFUND_MONEY_RETURN_STATUS.DONE];
    }
    // Add a default return statement here
    return undefined;
}

const returnStatus = (types) => {
    if (types !== ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE && types !== ADVANCE_REFUND_MONEY_STATUS.STATUS_ALL && types !== ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT) {
        return types
    }
    if (types == ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE) {
        return ADVANCE_REFUND_MONEY_STATUS.STATUS_FINISHED
    }
    if (types === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT) {
        return ADVANCE_REFUND_MONEY_STATUS.STATUS_FINISHED
    }
}


export class FilterAdvanceRefundMoneyType {
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable status?: ADVANCE_REFUND_MONEY_STATUS;
    @observable type?: ADVANCE_REFUND_MONEY_TYPE[];
    @observable return_advances_status?: ADVANCE_REFUND_MONEY_RETURN_STATUS[] = []

    constructor(status: ADVANCE_REFUND_MONEY_STATUS) {
        makeObservable(this)
        this.status = returnStatus(status)
        this.return_advances_status = renderStatusReturn(status as ADVANCE_REFUND_MONEY_STATUS);
    }
}

interface IProviderProps {
    children: React.ReactChild;
    types: ADVANCE_REFUND_MONEY_STATUS
}

export const AdvanceRefundMoneyContext = React.createContext<AdvanceRefundMoneyContextType | null>(null)
export const AdvanceRefundMoneyProvider = observer(({ types, children }: IProviderProps) => {
    const { isRefreshing, tabActive } = useManagementAdvanceMoneyContext()

    const context = useBaseContextProvider<FilterAdvanceRefundMoneyType, AdvanceRefundMoneyModel>(
        new FilterAdvanceRefundMoneyType(types),
        request
    )

    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [tabActive])

    async function request(
        filter: FilterAdvanceRefundMoneyType,
        index,
        pageSize
    ): Promise<{ count: number; list: AdvanceRefundMoneyModel[]; offset: number }> {
        // ): Promise<{ count: number; list: AdvanceRefundMoneyModel[]; offset: number }> {
        const uc = new AdvanceMoneyUseCase()

        return await uc.fetchInternal(
            filter,
            index,
            pageSize
        )
    }

    return (
        <AdvanceRefundMoneyContext.Provider
            value={{
                ...context,
            }}
        >
            {children}
        </AdvanceRefundMoneyContext.Provider>
    )
})
