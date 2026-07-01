import { makeObservable, observable } from "mobx";
import React, { createContext, useContext, useState } from "react";
import { StatusSortAccountAgency, StatusSortAgencyDistribution } from "../../../based/assets";
import { IBaseContextType, IContextFilter, useBaseContextProvider } from "../../../based/context";
import { AGENCY_DISTRIBUTION_TYPE, LEVEL_AGENCY_DISTRIBUTION_TYPE, TYPE_ACCOUNT_AGENCY, AccountAgencyListModel } from "../../../models";
import { observer } from "mobx-react-lite";
import { DistributionUseCase } from "../usecase/distribution-usecase";


export class AccountAgencyFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortAccountAgency.created_at;
    @observable type: TYPE_ACCOUNT_AGENCY[] = [];

    constructor() {
        super();
        makeObservable(this);
    }

}

export class ListAccountAgencyContextType extends IBaseContextType<AccountAgencyListModel, AccountAgencyFilterType> {
}

interface IProps {
    children?: React.ReactNode;
}

export const ListAccountAgencyContext = createContext<ListAccountAgencyContextType | null>(null);

export const useListAccountAgencyContext = (): ListAccountAgencyContextType => {
    return useContext(ListAccountAgencyContext) as ListAccountAgencyContextType;
}

const data = [
    {
        id: 1,
        name: 'Agency 1',
        status: AGENCY_DISTRIBUTION_TYPE.PROCESSING,
        created_at: '2022-01-01',
        level: 1,
    }
]

export const ListAccountAgencyContextProvider = observer(({ children }: IProps) => {

    const context = useBaseContextProvider<AccountAgencyFilterType, AccountAgencyListModel>(new AccountAgencyFilterType(), request);
    
    async function request(filter: AccountAgencyFilterType, index: number, pageSize: number): Promise<{ count: number, list: AccountAgencyListModel[], offset: number }> {
        
        return {
            count: data.length,
            list: data,
            offset: 1
        }
    }

    React.useEffect(() => {
        context.onRefresh()
    }, [])
    
    return (
        <ListAccountAgencyContext.Provider
        value={{
            ...context,
        }}>

            {children}
        </ListAccountAgencyContext.Provider>
    )
})