import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext } from "react";
import { StatusSortContact, TYPE_DATE } from "../../../based/assets";
import { ContractsModel } from "../../../models";

export class ManagementContractsStatusFilterType {
    @observable type!: StatusSortContact;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class ManagementContractsContextType {
    filter?: FilterManagementContractsType;
    itemUpdate?: ContractsModel
    setItemUpdate!: (value) => void;
    setFilter!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;

}

export class FilterManagementContractsType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}



export const ManagementContractsContext = React.createContext<ManagementContractsContextType>(
    {
        filter: undefined,
        setFilter: (value) => { throw "" },
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)
export function useManagementContractsContext(): ManagementContractsContextType {
    return useContext(ManagementContractsContext)
}
interface IProviderProps {
    children: React.ReactChild
}
export const ManagementContractsProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementContractsContext();

    return <ManagementContractsContext.Provider value={data}>
        {children}
    </ManagementContractsContext.Provider>
});

const useProviderManagementContractsContext = (): ManagementContractsContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<ContractsModel>();
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [filter, setFilter] = React.useState<FilterManagementContractsType>(new FilterManagementContractsType())
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }

    return {
        filter,
        setFilter,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        isRefreshing,
        onRefresh,

    }
}