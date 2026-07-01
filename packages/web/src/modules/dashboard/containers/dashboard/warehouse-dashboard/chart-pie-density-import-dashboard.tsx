import { useDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SimplePieChart } from "web-components";

export const ChartPieDensityImportDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext()

    return <div className='w-2/5 flex justify-center items-center border-l ml-3'>
        {data.getMajorityImportDensityOccupyLargest && data.getMajorityImportDensityOccupyLargest.length == 0 &&
            <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
        }
        {data.getMajorityImportDensityOccupyLargest && data.getMajorityImportDensityOccupyLargest.length > 0 &&
            <SimplePieChart 
                data={data.getMajorityImportDensityOccupyLargest}
                xField="vendor_name"
                yField="import_amount"
                color={['#03703C', '#574191', '#ED6E33', '#5B91F4']}
                height={300}
            />
        }
    </div>
})