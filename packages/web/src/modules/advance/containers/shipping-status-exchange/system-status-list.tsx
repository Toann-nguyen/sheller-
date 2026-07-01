import { Spin } from "antd";
import { useCreateShippingStatusExchangeContext } from "core-modules";
import { AddvanceSettingAPI, SystemShippingStatus } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ItemSelectShippingPartnerStatus } from "../../components/shipping-status-exchange/item-select-shipping-partner-status";

export const SystemStatusLists = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping_status_exchange');
    const [fetching, setFetching] = useState(false)
    const { data, isRefresh } = useCreateShippingStatusExchangeContext()

    useMemo(async () => {
        if (isRefresh) return
        setFetching(true)
        let resApi = await AddvanceSettingAPI.listTrackingCodeStatus({
        })
        if (resApi.Status) {
            let dataMapping = resApi.Data.data.map(el => {
                return Object.assign(new SystemShippingStatus(), el)
            })
            data.listSystemShippingStatus = dataMapping
        }
        setFetching(false)
    }, [isRefresh])

    return (
        <div className="flex flex-1 flex-col">
            {!fetching && data.listSystemShippingStatus?.map((item, index) => (
                <div key={index} className="w-full flex flex-row border-b border-gray-100">
                    <div className="flex-1 border-r min-h-[40px] border-gray-100">
                        <div className="w-full px-2 flex flex-col justify-center h-full">  <span className="text-lmd ">{t(item.name!) || ""}</span></div>
                    </div>
                    {data.shipping_partner.id ? <ItemSelectShippingPartnerStatus item={item} /> : <div className="flex-[2]"></div>}
                </div>
            ))}
            {data.errorSelectTrackingCode &&
                <div className="p-2">
                    <span className="text-red-400">{t(data.errorSelectTrackingCode)}</span>
                </div>
            }
            {!fetching && data.listSystemShippingStatus.length === 0 &&
                <div className='w-full h-full flex flex-col justify-center items-center'>
                    <img src='/images/app/not-found.jpg' className='w-40 h-40' />
                    <span className='text-gray-300'>{t("dont_have_data")}</span>
                </div>
            }
            {fetching &&
                <div className="min-h-[400px] opacity-100 z-50 flex justify-center items-center flex-col"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Spin />
                    <span>Loading...</span>
                </div>
            }
        </div>
    )
})