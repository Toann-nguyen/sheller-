import { observer } from "mobx-react";
import React, { createContext, useContext, useEffect, useState } from "react";
import { DataShippingOverview, ShippingAPI } from "../../../based/servers";

export type ShippingOverViewContextType = {
    dataOverView: DataShippingOverview
}


export const ShippingOverViewContext = createContext<ShippingOverViewContextType>(
    {
        dataOverView: new DataShippingOverview(),
    }
)

export function useShippingOverViewContext(): ShippingOverViewContextType {
    return useContext(ShippingOverViewContext)
}

interface Iprop {
    children?: React.ReactNode;
}

export const ShippingOverViewContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderShippingOverViewContext()

    return <ShippingOverViewContext.Provider value={value}>
        {children}
    </ShippingOverViewContext.Provider>
})

const useProviderShippingOverViewContext = (): ShippingOverViewContextType => {
    const [data] = useState<DataShippingOverview>(new DataShippingOverview())

    const getTotalBillOfLadingPerStatus = async () => {
        let param = {
            start_date: data.start_date,
            end_date: data.end_date,
            warehouse_id: data.warehouseSelect ? data.warehouseSelect.id : null
        }
        let resApi = await ShippingAPI.listTotalBillOfLadingWithTrackingStatus(param)
        if (resApi.Status) {
            data.dataBillTrackingStatus = resApi.Data.data
        }
    }

    const getDataToCharBillAndFee = async () => {
        data.dataFromApi = {}
        let param = {
            start_date: data.start_date,
            end_date: data.end_date,
            warehouse_id: data.warehouseSelect ? data.warehouseSelect.id : null
        }
        let resApi = await ShippingAPI.listShipVendorOverview(param)
        if (resApi.Status) {
            data.dataFromApi = resApi.Data.data
        }
    }


    useEffect(() => {
        getTotalBillOfLadingPerStatus()
        getDataToCharBillAndFee()
    }, [
        data.end_date,
        data.start_date,
        data.warehouseSelect
    ])

    return {
        dataOverView: data,
    }
}
