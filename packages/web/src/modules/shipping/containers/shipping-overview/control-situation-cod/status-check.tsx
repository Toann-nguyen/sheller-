import { currencyFormat } from "core-common";
import { useShippingOverViewContext } from "core-modules";
import { ShippingAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Loading } from "web-components";

export const StatusCheck = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const [isFetching, onFetching] = useState<boolean>(false)
    const { dataOverView } = useShippingOverViewContext()
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    useMemo(async () => {
        dataOverView.dataForControlOverView = []
        onFetching(true)
        let param = {
            start_date: dataOverView.start_date,
            end_date: dataOverView.end_date,
            warehouse_id: dataOverView.warehouseSelect ? dataOverView.warehouseSelect.id : null
        }
        let resApi = await ShippingAPI.forcontrolSituationOverView(param)
        if (resApi.Status) {
            dataOverView.dataForControlOverView = resApi.Data.data.map(el => {
                return {
                    Cod: el.Cod,
                    fee_ship_vendor: Math.round(Number(el.fee_ship_vendor)),
                    number_transport: el.number_transport,
                    status: el.status,
                }
            })
            forceUpdate()
        }
        onFetching(false)
    }, [dataOverView.end_date, dataOverView.start_date, dataOverView.warehouseSelect])
    return (
        <div className="w-[377px] flex-none flex flex-col">
            <div className="h-[40px]"></div>
            <div className="w-full flex-none flex flex-col border-r space-y-2">
                <div className="w-full flex flex-row">
                    <span className="flex-1 font-medium text-blue-600 h-[24px]">{t("status")} </span>
                    <span className="flex-1 font-medium text-blue-600 h-[24px]">{t("number_delivery")} </span>
                    <span className="flex-1 font-medium text-blue-600 h-[24px]">{t("collection")} </span>
                    <span className="flex-1 font-medium text-blue-600 h-[24px]">{t("fee_dvvc")} </span>
                </div>
                <div className=" flex flex-col w-full space-y-2">
                    {dataOverView.dataForControlOverView.length > 0 && dataOverView.dataForControlOverView.map((item, index) => (
                        <div key={Math.random()} className="flex flex-row w-full">
                            <span className="flex-1">{item.status}</span>
                            <span className="flex-1">{item.number_transport}</span>
                            <span className="flex-1">{currencyFormat(item.Cod)}</span>
                            <span className="flex-1">{currencyFormat(item.fee_ship_vendor) || 0}</span>
                        </div>
                    ))
                    }
                    {dataOverView.dataForControlOverView.length == 0 && !isFetching &&
                        <div className="w-full flex items-center justify-center">
                            <img src='/images/app/not-found.jpg' className='w-[100px] h-[100px]' />
                        </div>
                    }
                    {dataOverView.dataForControlOverView.length == 0 && isFetching && <div className="w-full h-[100px] flex flex-row items-center justify-center">
                        <Loading />
                    </div>}
                </div>
            </div>
        </div>
    )
})