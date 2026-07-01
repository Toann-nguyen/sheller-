import { makeObservable, observable } from "mobx";
import React, { createContext, useContext, useState } from "react";
import { StatusSortAgencyDistribution } from "../../../based/assets";
import { IBaseContextType, IContextFilter, useBaseContextProvider } from "../../../based/context";
import { AGENCY_DISTRIBUTION_TYPE, AgencyDistributionListModel, LEVEL_AGENCY_DISTRIBUTION_TYPE } from "../../../models";
import { observer } from "mobx-react-lite";
import { DistributionUseCase } from "../usecase/distribution-usecase";


export class AgencyDistributionFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortAgencyDistribution.created_at;
    @observable level: LEVEL_AGENCY_DISTRIBUTION_TYPE[] = [];
    @observable screen: AGENCY_DISTRIBUTION_TYPE = AGENCY_DISTRIBUTION_TYPE.PROCESSING;
    

    constructor() {
        super();
        makeObservable(this);
    }

}

export class ListAgencyDistributionContextType extends IBaseContextType<AgencyDistributionListModel, AgencyDistributionFilterType> {
    itemView?: boolean;
    setItemView!: (value: boolean) => void;
}

interface IProps {
    children?: React.ReactNode;
    type?: AGENCY_DISTRIBUTION_TYPE
}

export const ListAgencyDistributionContext = createContext<ListAgencyDistributionContextType | null>(null);

export const useListAgencyDistributionContext = () => {
    return useContext(ListAgencyDistributionContext);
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

export const ListAgencyDistributionContextProvider = observer(({ children, type }: IProps) => {
    const context = useBaseContextProvider<AgencyDistributionFilterType, AgencyDistributionListModel>(new AgencyDistributionFilterType(), request);
    const [itemView, setItemView] = useState(false);
    
    async function request(filter: AgencyDistributionFilterType, index: number, pageSize: number): Promise<{ count: number, list: AgencyDistributionListModel[], offset: number }> {
        
        // filter.screen = type ?? filter.screen;
        const uc = new DistributionUseCase();
        const response =  await uc.fetchInternal({
           ...filter,
        }, index, pageSize);
        console.log('response', response)
        return response;
        // return {
        //     count: data.length,
        //     list: data,
        //     offset: 0,
        // };
    }

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    
    return (
        <ListAgencyDistributionContext.Provider value={{
            ...context,
            itemView,
            setItemView,
        }}>
            {children}
        </ListAgencyDistributionContext.Provider>
    )
})