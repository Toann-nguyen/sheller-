import { Tooltip } from "antd"
import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ItemDVVCDashboard } from "./item-DVVC-dashboard"

export const DVVCUseMostDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext()

    return <div className="w-[375px] h-[410px] border rounded-md flex-none" >
        <div className='font-medium text-llg p-3'>{t("DVVC_use_most")}</div>
        <div className='w-full  flex justify-between p-3 border-b'>
            <span>{t('ship_vendor')}</span>
            <Tooltip title={"total_order_shipping"}>
                <span>{t('number_order')}</span>
            </Tooltip>
        </div>
        <div className="w-full h-[320px] overflow-y-auto">
            {data.dataShipVendorMostUsed.length > 0 &&
                data.dataShipVendorMostUsed.map((item, index) => <ItemDVVCDashboard key={index} item={item} />)
            }
            {data.dataShipVendorMostUsed && data.dataShipVendorMostUsed.length == 0 &&
                <div className="w-full h-full flex flex-col items-center justify-center">
                    <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
                </div>
            }
        </div>
    </div>
})