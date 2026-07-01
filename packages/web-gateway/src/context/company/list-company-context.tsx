import { observer } from 'mobx-react';
import React, { useContext, useEffect, useState } from 'react';
import "reflect-metadata";
import { CompanyModel } from 'src/model/company-model';
import { SetupAPI } from 'src/server-api/api/setup.api';




export type ListCompanyContextType = {
    listCompany: CompanyModel[];
    onRefetch: () => void;
    isLoading: boolean
}

export const ListCompanyContext = React.createContext<ListCompanyContextType>({
    listCompany: [],
    isLoading: false,
    onRefetch: () => { }
})

export function useListCompanyContext(): ListCompanyContextType {
    return useContext(ListCompanyContext)
}

interface IProps {
    children: React.ReactNode
}

export const ListCompanyProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderListCompanyContext()
    return <ListCompanyContext.Provider value={zoomUsValue}>{children}</ListCompanyContext.Provider>
})


function useProviderListCompanyContext(): ListCompanyContextType {
    const [listCompany, setListCompany] = useState<CompanyModel[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const getListCompany = async () => {
        setIsLoading(true);
        const res = await SetupAPI.getCompany();
        if (res.Status) {
            setListCompany(res.Data.data);
        }
        setIsLoading(false);
    }

    useEffect(() => {
        getListCompany()
    }, []);

    const onRefetch = () => {
        getListCompany();
    }

    return {
        listCompany,
        isLoading,
        onRefetch
    }
}
