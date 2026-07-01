import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { BuyPackageModel, IDuration, Params } from "src/model/buy-package-model";
import { SetupAPI } from "src/server-api/api/setup.api";
import { Toast } from "web-components";
import { useStores } from "web-gateway-store";

export type BuyPackageContextType = {
    data: BuyPackageModel;
    getVoucher: (voucher: string) => void
    onCreactOrder: () => Promise<any>;
}

export const BuyPackageContext = React.createContext<BuyPackageContextType>({
    data: new BuyPackageModel(),
    getVoucher: (voucher: string) => { },
    onCreactOrder: () => new Promise<any>(() => { }),
});

export function useBuyPackageContext(): BuyPackageContextType {
    return useContext(BuyPackageContext)
}

interface IProps {
    children: React.ReactNode;
    idPack: any;
    idProduct: any;

}

export const BuyPackageProvider = observer(({ children, idPack, idProduct }: IProps) => {
    const zoomUsValue = useProviderBuyPackageContext(idPack, idProduct)

    return <BuyPackageContext.Provider value={zoomUsValue}>{children}</BuyPackageContext.Provider>
});

const useProviderBuyPackageContext = (idPack, idProduct): BuyPackageContextType => {
    const [data, setData] = useState<BuyPackageModel>(new BuyPackageModel());
    const { sessionStore } = useStores();
    const initData = async () => {
        let res = await getBuyPackage();

        if (res) {
            data.name = res.name;
            data.two_year_fee = res.two_year_fee;
            data.unit = res.unit;
            data.monthy_fee = res.monthy_fee;
            data.taxes = res.package.taxes;
            data.package = res.package;
            data.data_duration = []
            let dataDuration = res.param.map(temp => {
                let p = new IDuration();
                p.key = temp.id;
                p.label = temp.label;
                p.product_id = temp.product_id;
                p.price = temp.price;
                return p;
            });
            data.duration = +dataDuration[0].key;
            data.data_duration = dataDuration;
            data.buyer_address = sessionStore.profile?.company.address;
            data.buyer_company_name = sessionStore.profile?.company.name;
            data.buyer_name = sessionStore.users?.name;
            data.buyer_phone = sessionStore.users?.phone;
            data.buyer_email = sessionStore.users?.email;
            data.vat_address = sessionStore.profile?.company.address;
            data.vat_company_name = sessionStore.profile?.company.name;
            data.vat_phone = sessionStore.users?.phone;
            data.vat_email = sessionStore.users?.email;

        }
    }


    const getBuyPackage = async () => {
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
            data.coupon_code = res.Data.data.code;
            data.pricer_voucher = res.Data.data.amount;
        } else {
            Toast(res.Message, "error");
        }

    }
    const onCreactOrder = async () => {

        let params: Params = {
            company_id: sessionStore.profile?.company.id,
            product_id: data.data_duration?.find(x => x.key == data.duration)?.product_id!,
            duration: data.duration,
            buyer_name: data.buyer_name,
            buyer_email: data.buyer_email,
            buyer_phone: data.buyer_phone,
            buyer_postal_code: data.buyer_postal_code,
            buyer_country: data.buyer_country,
            payment_method: String(data.payment_method),
            buyer_company_name: data.buyer_company_name,
            buyer_address: data.buyer_address,
            product_group_id: idProduct,
            price: data.two_year_fee,
            discount_amount: data.pricer_voucher,
            grand_total: data.totalAmount,
            tax: data.taxes!.length > 0 ? data.taxes!.reduce((acc, obj) => acc + obj.rate!, 0) : 0,
            code: data.coupon_code || "",
        }
        if (data.has_vat_invoice) {
            params.has_vat_invoice = 1;
            params.vat_company_name = data.vat_company_name;
            params.vat_phone = data.vat_phone;
            params.vat_email = data.vat_email;
            params.vat_postal_code = data.vat_postal_code;
            params.vat_address = data.vat_address;
            params.vat_country = data.vat_country;
        }

        let res = await SetupAPI.postOrder(params);;
        if (res.Status) {
            console.log(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
        return res;
    }
    useEffect(() => {
        initData();
    }, [idProduct]);

    return {
        data: data,
        getVoucher,
        onCreactOrder
    };
};