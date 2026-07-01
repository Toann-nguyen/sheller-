import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { DetailProductModel } from "src/model/detail-product-model";
import { SetupAPI } from "src/server-api/api/setup.api";

export type DetailProductContextType = {
    data: DetailProductModel;
}

export const DetailProductContext = React.createContext<DetailProductContextType>({
    data: new DetailProductModel(),
});

export function useDetailProductContext(): DetailProductContextType {
    return useContext(DetailProductContext)
}

interface IProps {
    children: React.ReactNode;
    id: any
}

export const DetailProductProvider = observer(({ children, id }: IProps) => {
    const zoomUsValue = useProviderDetailProductContext(id)

    return <DetailProductContext.Provider value={zoomUsValue}>{children}</DetailProductContext.Provider>
});

const useProviderDetailProductContext = (id): DetailProductContextType => {
    const [data, setData] = useState<DetailProductModel>(new DetailProductModel());


    const getPackage = async () => {
        let res = await SetupAPI.getPakages({ id: id });
        if (res.Status) {
            setData(res.Data.data)
        }
        return undefined;
    };


    useEffect(() => {
        getPackage();
    }, [id]);

    return {
        data: data,
    };
};