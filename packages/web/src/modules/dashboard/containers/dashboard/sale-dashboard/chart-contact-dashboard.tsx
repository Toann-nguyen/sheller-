
import { useDashboardContext } from 'core-modules';
import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from "react-i18next";
import { SimpleBarChart } from "web-components";
import { DropdownSelectContactWarehouse } from './dropdown-select-contact-warehouse';

export const ChartContactDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext();

    const chartData = data.contacts.map(x => ({
        arg: moment(x.date).format("DD/MM"),
        val: Number(x.value)
    }));

    return <div className="w-full ">
        <div className="flex w-full h-[52px] justify-between items-center p-3">
            <div className="flex flex-row items-center space-x-2 font-medium ">
                <span>{t("owarehouse")}: </span>
                <DropdownSelectContactWarehouse
                    owarehouse_id={data.filter?.owarehouse_id}
                    onSelect={(owarehouse) => data.filter!.owarehouse_id = owarehouse.id}
                    clear={() => data.filter!.owarehouse_id = undefined}
                />
            </div>
        </div>
        <SimpleBarChart 
            data={chartData} 
            xField="arg" 
            yField="val" 
            color="#C2DBFF" 
            height={231} 
        />
    </div>
})
