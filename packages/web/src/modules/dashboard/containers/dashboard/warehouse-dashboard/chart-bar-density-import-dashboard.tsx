import { useDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { SimpleBarChart } from "web-components";

export const ChartbarDensityImportDashboard = observer(() => {
    const [t,] = useTranslation("dashboard");
    const { data } = useDashboardContext()

    const chartData = data.getMajorityImportOccupyLargest.map(el => ({
        ...el,
        date: moment(el.date).format("DD/MM")
    }));

    const yFields = data.dataVendorKeyName ? data.dataVendorKeyName.slice(1) : [];

    return (
        <div className="w-3/5">
            <div className="py-3 font-medium">{t("value_import")}</div>
            <SimpleBarChart 
                data={chartData} 
                xField="date" 
                yField={yFields} 
                color={['#5B91F4', '#03703C', '#ED6E33', '#574191']}
                height={310} 
            />
        </div>
    );
});
