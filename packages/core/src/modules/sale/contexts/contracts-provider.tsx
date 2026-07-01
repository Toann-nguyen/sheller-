import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React from "react";
import { StatusSortContact, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { CONTRACTS_STATUS, CONTRACTS_TYPE, ContractsModel, IUser } from "../../../models";
import { ContractsUseCase } from "../usecase";
import { useManagementContractsContext } from "./management-contracts-context";

class StatusFilterType {
    @observable type!: StatusSortContact;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class ContractsContextType extends IBaseContextType<ContractsModel, FilterContractsType> {
}
export class FilterContractsType {
    @observable status: CONTRACTS_STATUS[] = [
        CONTRACTS_STATUS.NEW,
        CONTRACTS_STATUS.STILL_VALID,
        CONTRACTS_STATUS.TYPING,
        CONTRACTS_STATUS.EXPIRES,
        CONTRACTS_STATUS.CANCELED,
        CONTRACTS_STATUS.CANCEL_OUTRIGHT
    ]
    @observable users?: IUser[] = []
    @observable created_by_id?: string = undefined
    @observable contract_type?: CONTRACTS_TYPE = undefined;
    @observable sort?: string = '-' + StatusSortContact.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterType[] = [{
        type: StatusSortContact.contract_value,
        start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    },
    {
        type: StatusSortContact.callback_at,
        start: moment().add('year', -2).format('DD-MM-YYYY'),
        end: moment().add('year', 2).format('DD-MM-YYYY'),
        typeTime: TYPE_DATE.ALL
    },
    ]
    constructor() {
        makeObservable(this)
    }
}

export const ContractsContext = React.createContext<ContractsContextType | null>(null);
interface IProviderProps {
    children: React.ReactChild
    type: CONTRACTS_TYPE
}

const ContractsProvider = observer(({ children, type }: IProviderProps) => {
    const { isRefreshing, filter: filterDate, } = useManagementContractsContext();
    const context = useBaseContextProvider<FilterContractsType, ContractsModel>(
        new FilterContractsType(),
        request
    )

    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [filterDate?.start, filterDate?.end])

    async function request(
        filter: FilterContractsType,
        index,
        pageSize
    ): Promise<{ count: number; list: ContractsModel[]; offset: number }> {
        const uc = new ContractsUseCase()
        const newFilter = JSON.parse(JSON.stringify(filter));
        if (type !== CONTRACTS_TYPE.ALL) {
            newFilter.contract_type = type;
        }

        return await uc.fetchInternal(
            {
                ...newFilter,
                [StatusSortContact.created_at]: `${filterDate?.start}${String(",")}${filterDate?.end}`,
            },
            index,
            pageSize);
    }

    return <ContractsContext.Provider value={{
        ...context,
    }}>
        {children}
    </ContractsContext.Provider>
})
export { ContractsProvider };


