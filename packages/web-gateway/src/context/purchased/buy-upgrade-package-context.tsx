import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { BuyUpgradePackageModel } from "src/model/buy-upgrade-package-model";
import { SetupAPI } from "src/server-api/api/setup.api";
import { Toast } from "web-components";

export type BuyUpgradePackageContextType = {
    data: BuyUpgradePackageModel;
    getVoucher: (voucher: string) => void
}

export const BuyUpgradePackageContext = React.createContext<BuyUpgradePackageContextType>({
    data: new BuyUpgradePackageModel(),
    getVoucher: (voucher: string) => { }
});

export function useBuyUpgradePackageContext(): BuyUpgradePackageContextType {
    return useContext(BuyUpgradePackageContext)
}

interface IProps {
    children: React.ReactNode;
    idPack: any;
    idProduct: any;

}

export const BuyUpgradePackageProvider = observer(({ children, idPack, idProduct }: IProps) => {
    const zoomUsValue = useProviderBuyUpgradePackageContext(idPack, idProduct)

    return <BuyUpgradePackageContext.Provider value={zoomUsValue}>{children}</BuyUpgradePackageContext.Provider>

});

const useProviderBuyUpgradePackageContext = (idPack, idProduct): BuyUpgradePackageContextType => {
    const [data, setData] = useState<BuyUpgradePackageModel>(new BuyUpgradePackageModel());

    const getBuyUpgradePackage = async (idProduct) => {
        let res = await SetupAPI.getDetailProduct(idProduct);

        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    };

    const getVoucher = async (voucher) => {
        let res = await SetupAPI.getVoucher(voucher);
        if (res.Status) {
            Toast(res.Message, "success")
            data.pricer_voucher = res.Data.data.price;
        } else {
            Toast(res.Message, "error");

        }

    }


    const initData = async (result?: any) => {
        let resDetail: any;
        if (result) {
            resDetail = result;
        } else {
            resDetail = await getBuyUpgradePackage(idProduct);
        }
        if (resDetail) {
            data.id = resDetail.id;
            data.packaged = resDetail.children.find(item => item.id == idPack)
        }
    };

    useEffect(() => {
        initData();
    }, [idProduct, idPack]);

    return {
        data: data,
        getVoucher
    };
};