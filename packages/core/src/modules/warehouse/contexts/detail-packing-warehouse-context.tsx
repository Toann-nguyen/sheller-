import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { CreatePackingWarehouseModel } from "../../../based/servers/params/packing-warehouse.param";
import { useCoreStores } from "../../../stores";
import { useCreatePackingHooks } from "../hooks/use-create-packing-hook";

export type DetailPackingtWarehouseContextType = {
    detail: CreatePackingWarehouseModel;
}

export const DetailPackingtWarehouseContext = createContext<DetailPackingtWarehouseContextType>(
    {
        detail: new CreatePackingWarehouseModel(),
    }
)

export function useDetailPackingWarehousesContext(): DetailPackingtWarehouseContextType {
    return useContext(DetailPackingtWarehouseContext)
}

interface Iprop {
    children?: React.ReactNode;
    id: any
}

export const DetailPackingWareHousesContextProvider = observer(({ children, id }: Iprop) => {
    const value = useProviderDetailPackingWarehouseContext(id)

    return <DetailPackingtWarehouseContext.Provider value={value}>
        {children}
    </DetailPackingtWarehouseContext.Provider>
})

const useProviderDetailPackingWarehouseContext = (id): DetailPackingtWarehouseContextType => {
    const [data, setData] = useState<CreatePackingWarehouseModel>(new CreatePackingWarehouseModel())
    const [templateData, setTemplateData] = useState<any[]>([]);
    const { sessionStore } = useCoreStores();
    const { initData, configPackage, setConfigPackage, getDetailPack, convertProductToParam } = useCreatePackingHooks(data)

    useEffect(() => {
        data.id = id;
        initData();
    }, [id])

    return {
        detail: data,

    }
}