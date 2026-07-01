import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { DomainsModel } from "src/model/domain-model";
import { DomainAPI } from "src/server-api/api/domain.api";
import { useStores } from "web-gateway-store";

export type DomainsContextType = {
    data: DomainsModel[];
    onRefesh: () => void;
    listDomain: (domain?: string) => void;
}

export const DomainsContext = React.createContext<DomainsContextType>({
    data: [],
    onRefesh: () => { },
    listDomain: () => { },
});

export function useDomainsContext(): DomainsContextType {
    return useContext(DomainsContext)
}

interface IProps {
    children: React.ReactNode;


}

export const DomainsProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderDomainsContext()

    return <DomainsContext.Provider value={zoomUsValue}>{children}</DomainsContext.Provider>
});

const useProviderDomainsContext = (): DomainsContextType => {
    const [data, setData] = useState<DomainsModel[]>([]);
    const { sessionStore } = useStores();

    const listDomain = async (domain?: string) => {
        let params = {
            company_id: sessionStore.profile!.company.id!,
            domain: domain,
        }
        let res = await DomainAPI.getListDomain(params);
        if (res.Status) {
            setData(res.Data.data.data)
        }
    }
    const onRefesh = () => {
        listDomain()
    }

    useEffect(() => {
        listDomain()
    }, []);

    return {
        data: data,
        onRefesh,
        listDomain
    };
};