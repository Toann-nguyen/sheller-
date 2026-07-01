import { useDashboardContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { SimplePieChart } from 'web-components';

export const ChartPieSourceDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext()

    return <div className="w-[375px] h-full flex-none flex flex-col">
        <div className='font-medium flex-none text-llg p-3'>{t("contact_source")}</div>
        <div className='w-full h-full flex flex-row items-center justify-center'>
            {data.getMajoritySourceContactOccupyLargest && data.getMajoritySourceContactOccupyLargest.length == 0 ? (
                <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
            ) : (
                <SimplePieChart 
                    data={data.getMajoritySourceContactOccupyLargest || []}
                    xField="source_item"
                    yField="source_count"
                    height={250}
                />
            )}
        </div>
    </div>
})

