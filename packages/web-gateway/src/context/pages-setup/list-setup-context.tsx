import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataSetupModel } from "src/model/setup-model";
import { SetupAPI } from "src/server-api/api/setup.api";
import { useStores } from "web-gateway-store";



export type ListSetupContextType = {
    data: DataSetupModel;
};

export const ListSetupContext = createContext<ListSetupContextType>({
    data: new DataSetupModel(),
});

export function useListSetupContext(): ListSetupContextType {
    return useContext(ListSetupContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const ListSetupContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataSetupModel>(new DataSetupModel());
    const navigate = useNavigate();
    const { sessionStore } = useStores();
    console.log("sessionStore", sessionStore);


    const getListProducts = async () => {
        const res = await SetupAPI.getListProduct()
        if (res.Status) {
            data.listProducts = res.Data.data
        }
    }
    useEffect(() => {
        getListProducts();
        getListDevise()
    }, [])


    const value = {
        data: data,
    };



    const getListDevise = async () => {
        if (sessionStore.order_success.products[0].package) {
            const res = await SetupAPI.getListDevise(sessionStore.order_success.products[0].package.id)
            if (res.Status) {
                const newData = res.Data.data.package_info.divices.map(item => {
                    return { ...item, is_checked: false }
                })
                data.listDevise = newData
            }
        }
    }


    return <ListSetupContext.Provider value={value}>
        {children}
    </ListSetupContext.Provider>;
});
