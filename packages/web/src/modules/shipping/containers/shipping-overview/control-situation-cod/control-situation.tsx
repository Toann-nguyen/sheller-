import { useShippingOverViewContext } from "core-modules";
import { ShippingAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Loading } from "web-components";
import { ItemShipping } from "./item-shipping";
import { NoDataShipping } from "./no-data-shipping";
import { StatusCheck } from "./status-check";

export const ControlSituationCOD = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const [isFetching, onFetching] = useState<boolean>(false)
    const { dataOverView } = useShippingOverViewContext()
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    useMemo(async () => {
        dataOverView.listShippingPartner = undefined
        onFetching(true)
        let param = {
            start_date: dataOverView.start_date,
            end_date: dataOverView.end_date,
            warehouse_id: dataOverView.warehouseSelect ? dataOverView.warehouseSelect.id : null
        }
        let resApi = await ShippingAPI.shipVendorRenevueOverview(param)
        if (resApi.Status) {
            dataOverView.listShippingPartner = resApi.Data.data
            forceUpdate()
        }
        onFetching(false)
    }, [dataOverView.end_date, dataOverView.start_date, dataOverView.warehouseSelect])

    return <div className=" px-3 py-3 w-full flex flex-col">
        <div className="w-full">
            <span className="font-medium">{t("status_exchange_COD")} </span>
            <span className="text-lxs text-blue-400">({t("detail")})</span>
        </div>
        <div className="w-full flex flex-row">
            <StatusCheck />
            <div className="w-2/3 flex flex-col">
                <div className="w-full h-[40px] px-2 flex flex-col justify-center">
                    <span className="font-medium ">{t("detail_shipping")}</span>
                </div>
                <div className="w-full flex flex-1 flex-col overflow-x-auto">
                    {dataOverView.listShippingPartner && <div className="flex flex-row">
                        {Object.values(dataOverView.listShippingPartner).map((item, index) => <ItemShipping item={item} key={index} />)}
                    </div>}
                    {!dataOverView.listShippingPartner && isFetching && <div className="w-full h-[100px] flex flex-row items-center justify-center">
                        <Loading />
                    </div>}
                    {!dataOverView.listShippingPartner && !isFetching && <div className="w-full h-[100px] flex flex-col items-center justify-center">
                        <NoDataShipping />
                    </div>}
                </div>
            </div>
        </div>
    </div>
})