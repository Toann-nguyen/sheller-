
import { useDashboardContext } from 'core-modules';
import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from "react-i18next";
import { SimpleBarChart } from 'web-components';

export const ChartCustomerDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext();

    const chartData = data.customers.map(x => ({
        arg: moment(x.date).format("DD/MM"),
        val: Number(x.value)
    }));

    return <div className="w-full py-10">
        <SimpleBarChart 
            data={chartData} 
            xField="arg" 
            yField="val" 
            color="#C2DBFF" 
            height={231} 
        />
    </div>
})
