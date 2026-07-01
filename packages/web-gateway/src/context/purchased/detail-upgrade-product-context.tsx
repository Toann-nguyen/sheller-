import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { ChildrenProductModel, DetailUpgradeProductModel } from "src/model/detail-upgrade-product-model";
import { SetupAPI } from "src/server-api/api/setup.api";

export type DetailUpgradeProductContextType = {
    data: DetailUpgradeProductModel;
}

export const DetailUpgradeProductContext = React.createContext<DetailUpgradeProductContextType>({
    data: new DetailUpgradeProductModel()
});

export function useDetailUpgradeProductContext(): DetailUpgradeProductContextType {
    return useContext(DetailUpgradeProductContext)
}

interface IProps {
    children: React.ReactNode;
    id: any
}

export const DetailUpgradeProductProvider = observer(({ children, id }: IProps) => {
    const zoomUsValue = useProviderDetailUpgradeProductContext(id)

    return <DetailUpgradeProductContext.Provider value={zoomUsValue}>{children}</DetailUpgradeProductContext.Provider>
});

const useProviderDetailUpgradeProductContext = (id): DetailUpgradeProductContextType => {
    const [data, setData] = useState<DetailUpgradeProductModel>(new DetailUpgradeProductModel());

    const getDetailUpgradeProduct = async (id) => {
        let res = await SetupAPI.getDetailProduct(id);

        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    };

    const initData = async (result?: any) => {
        let resDetail: any;
        if (result) {
            resDetail = result;
        } else {
            resDetail = await getDetailUpgradeProduct(id);
        }
        if (resDetail) {
            data.id = resDetail.id;
            data.image_ids = resDetail.image_ids
            data.name = resDetail.name
            data.description = resDetail.description
            data.logo = resDetail.logo
            data.children = resDetail.children.map((item) => {
                let x = new ChildrenProductModel();
                x.id = item.id
                x.image_ids = item.image_ids
                x.logo = item.logo
                x.price_settings = item.price_settings
                x.name = item.name
                x.sku = item.sku
                return x
            })
        }
    };

    useEffect(() => {
        initData();
    }, [id]);

    return {
        data: data
    };
};