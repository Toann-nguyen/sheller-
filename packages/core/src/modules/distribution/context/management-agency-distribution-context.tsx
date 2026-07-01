import { observer } from "mobx-react-lite";
import { createContext, useContext, useState } from "react";
import { AGENCY_DISTRIBUTION_TYPE, AgencyDistributionListModel } from "../../../models";

export class FilterManagementAgencyDistributionType {
    
}


export class ManagementAgencyDistributionContextType {
    filter?: FilterManagementAgencyDistributionType;
    itemUpdate?: AgencyDistributionListModel;
    setItemUpdate!: (value: AgencyDistributionListModel) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    step?: number;
    setStep!: (value: number) => void;
    activeIndex?: AGENCY_DISTRIBUTION_TYPE;
    setActiveIndex!: (value: AGENCY_DISTRIBUTION_TYPE) => void;

}

export const ManagementAgencyDistributionContext = createContext<ManagementAgencyDistributionContextType>({
    filter: new FilterManagementAgencyDistributionType(),
    itemUpdate: undefined,
    setItemUpdate: () => { },
    isCreateOrUpdate: undefined,
    setCreateOrUpdate: (value: boolean) => { },
    onRefresh: () => { },
    isRefreshing: undefined,
    step: 1,
    setStep: (value: number) => { },
    activeIndex: AGENCY_DISTRIBUTION_TYPE.PROCESSING,
    setActiveIndex: (value: AGENCY_DISTRIBUTION_TYPE) => {  }
});

interface IProviderProps {
    children: React.ReactNode;
}

export function useManagementAgencyDistributionContext(): ManagementAgencyDistributionContextType {
    return useContext(ManagementAgencyDistributionContext);
}

export const ManagementAgencyDistributionContextProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementAgencyDistributionContext();

    return (
        <ManagementAgencyDistributionContext.Provider value={data}>
            {children}
        </ManagementAgencyDistributionContext.Provider>
    );

})

const useProviderManagementAgencyDistributionContext = (): ManagementAgencyDistributionContextType => {
    const [filter, setFilter] = useState<FilterManagementAgencyDistributionType>(new FilterManagementAgencyDistributionType())
    const [itemUpdate, setItemUpdate] = useState<AgencyDistributionListModel | undefined>(undefined);
    const [isCreateOrUpdate, setCreateOrUpdate] = useState<boolean>(false)
    const [activeIndex, setActiveIndex] = useState<AGENCY_DISTRIBUTION_TYPE>(AGENCY_DISTRIBUTION_TYPE.PROCESSING);
    const [isRefreshing, setRefreshing] = useState<boolean>(false)
    const [step, setStep] = useState<number>(1)
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }

    return {
        isCreateOrUpdate,
        setCreateOrUpdate,
        isRefreshing,
        onRefresh,
        itemUpdate,
        setItemUpdate,
        step,
        setStep,
        activeIndex,
        setActiveIndex,
        filter
    };
}