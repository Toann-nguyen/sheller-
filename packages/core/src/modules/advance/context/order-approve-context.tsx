

import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { AddvanceSettingAPI, DataOrderApprove } from '../../../based/servers';
import { ResponseUseCase } from "../../../models/response-usecase-model";



export const OrderApproveContext = React.createContext<OrderApproveContextType>({
    data: new DataOrderApprove(),
    onSubmit: () => new Promise<any>(() => { }),
})

export type OrderApproveContextType = {
    data: DataOrderApprove,
    onSubmit: () => Promise<any>
}

export function useOrderApproveContext(): OrderApproveContextType {
    return useContext(OrderApproveContext)
}

interface IProps {
    children: React.ReactNode
}

export const OrderApproveProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderOrderApprove(OrderApproveContext)
    return <OrderApproveContext.Provider value={zoomUsValue}>{children}</OrderApproveContext.Provider>
})

function useProviderOrderApprove(context): OrderApproveContextType {
    const [data, setData] = useState<DataOrderApprove>(new DataOrderApprove());

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {

        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params: any = {
            "order_need_approval": data.isApprove,
            "price_editable": data.isChangePrice,
            "shipping_address_editable": data.isModifyAddress,
            "tax_address_editable": data.isModifyVatAdress
        };

        let resApi = await AddvanceSettingAPI.postApproveOrder(params);
        if (resApi.Status) {
            getApproveOrder()
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }


    const getApproveOrder = async () => {
        let res = await AddvanceSettingAPI.getApproveOrder();
        if (res.Status) {
            let o = res.Data.data.value;
            data.isApprove = o.order_need_approval;
            data.isChangePrice = o.price_editable;
            data.isModifyAddress = o.shipping_address_editable;
            data.isModifyVatAdress = o.tax_address_editable;
        }
    }

    useEffect(() => {
        getApproveOrder();
    }, [])

    return {
        data: data,
        onSubmit

    }
}

