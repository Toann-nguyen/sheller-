import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { CheckoutSuccessModel } from "src/model/checkout-success-model";
import { SetupAPI } from "src/server-api/api/setup.api";
import { useStores } from "web-gateway-store";



export type CheckoutSuccessContextType = {
    data: CheckoutSuccessModel;
}

export const CheckoutSuccessContext = React.createContext<CheckoutSuccessContextType>({
    data: new CheckoutSuccessModel()
});

export function useCheckoutSuccessContext(): CheckoutSuccessContextType {
    return useContext(CheckoutSuccessContext)
}

interface IProps {
    children: React.ReactNode;
    id?: any
}

export const CheckoutSuccessProvider = observer(({ children, id }: IProps) => {
    const zoomUsValue = useProviderCheckoutSuccessContext(id)

    return <CheckoutSuccessContext.Provider value={zoomUsValue}>{children}</CheckoutSuccessContext.Provider>
});

const useProviderCheckoutSuccessContext = (id): CheckoutSuccessContextType => {
    const [data, setData] = useState<CheckoutSuccessModel>(new CheckoutSuccessModel());
    const { sessionStore } = useStores();

    const getCheckoutSuccess = async () => {
        let res = await SetupAPI.getOrderDone(id);
        if (res.Status) {
            setData(res.Data.data);
            sessionStore.order_success = res.Data.data;
        }
    };

    useEffect(() => {
        getCheckoutSuccess();
    }, [id]);

    return {
        data
    };
};