import { Spin } from "antd"
import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ListVendorDashboard } from "./list-vendor-dashboard"

export const VendorDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext()
    return <div className="w-[375px] relative h-[326px] flex-none rounded  border">
        <div className='font-medium text-llg p-3'>{t("vendor_most")}</div>
        <div className='w-full  flex justify-between p-3 border-b'>
            <span>{t('vendor')}</span>
            <span>{t('value_import')}</span>
        </div>
        <ListVendorDashboard />
        {data.loadingVendor &&
            <div className="absolute w-full h-full justify-center items-center flex">
                <Spin />
            </div>
        }
    </div>
})