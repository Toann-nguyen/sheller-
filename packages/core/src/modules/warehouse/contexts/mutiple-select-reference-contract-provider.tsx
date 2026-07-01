
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React from "react";
import { StatusSortContact, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { CONTRACTS_STATUS, CONTRACTS_TYPE, ContractsModel, IUser } from "../../../models";
import { ContractsUseCase } from "../../sale/usecase";

class StatusFilterType {
    @observable type!: StatusSortContact;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class MultipleReferenceContractContextType extends IBaseContextType<ContractsModel, FilterMultipleReferenceContractType> {
}
export class FilterMultipleReferenceContractType {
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

export const MultipleReferenceContractContext = React.createContext<MultipleReferenceContractContextType | null>(null);
interface IProviderProps {
    children: React.ReactChild
    onSelect?: (item: any[]) => void
    type: CONTRACTS_TYPE
}

export const useMultipleReferenceContractContext = () => {
    const context = React.useContext(MultipleReferenceContractContext)
    if (!context) {
        throw new Error('useMultipleReferenceContractContext must be used within a MultipleReferenceContractProvider')
    }
    return context
}

const MultipleReferenceContractProvider = observer(({ children, type, onSelect }: IProviderProps) => {
    const context = useBaseContextProvider<FilterMultipleReferenceContractType, ContractsModel>(
        new FilterMultipleReferenceContractType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterMultipleReferenceContractType,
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
            },
            index,
            pageSize);
    }

    return <MultipleReferenceContractContext.Provider value={{
        ...context,
    }}>
        {children}
    </MultipleReferenceContractContext.Provider>
})
export { MultipleReferenceContractProvider };



