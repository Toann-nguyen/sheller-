import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { ItemVendorDashboard } from "./item-vendor-dashboard"

export const ListVendorDashboard = observer(() => {
    const { data } = useDashboardContext()

    return (
        <div className="w-full h-[235px] flex flex-col items-center justify-center overflow-y-auto">
            {data.dataVendorUseMost && data.dataVendorUseMost.length == 0 &&
                <img src='/images/app/not-found.jpg' className='w-[150px] h-[150px] object-cover' />
            }
            {data.dataVendorUseMost.length > 0 &&
                <div className="w-full h-full flex flex-col overflow-y-auto">
                    {data.dataVendorUseMost?.map((item, index) => <ItemVendorDashboard key={index} item={item} />)}
                </div>
            }
        </div>
    )
})